const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./18-Bqa7Q5U_.js","./index-DgCIre1J.js","./index-DZhJIlCk.css","./localized-decorator-jcVA-6g2.js","./_commonjsHelpers-CqkleIqs.js","./tslib.es6-RU1n5ZxP.js","./metadata-service-DOHVdCHl.js","./memoize-decorator-Bcs06flF.js","./index-CkHjF73x.js","./__vite-browser-external-DdyCmEfr.js","./story-template-BHJh11oo.js","./syntax-highlighter-CIUakjXU.js","./theme-styles-DKJTT3QU.js","./download-url-CwtO5fl3.js","./close-circle-iXFugNHX.js","./652-DgRWwB-A.js"])))=>i.map(i=>d[i]);
import{b as Tt,i as on,a as bt,n as hn,A as ta,e as ga,_ as $s,c as ma,m as ns,s as Od,r as va}from"./index-DgCIre1J.js";import{l as ba}from"./localized-decorator-jcVA-6g2.js";import{g as Ad}from"./_commonjsHelpers-CqkleIqs.js";import{_ as Ze}from"./tslib.es6-RU1n5ZxP.js";import{M as Md}from"./metadata-service-DOHVdCHl.js";import{t as Id,r as Ld}from"./index-CkHjF73x.js";import{S as Rd}from"./__vite-browser-external-DdyCmEfr.js";import"./story-template-BHJh11oo.js";import{d as na}from"./download-url-CwtO5fl3.js";import{a as $d,c as jd}from"./close-circle-iXFugNHX.js";import"./memoize-decorator-Bcs06flF.js";import"./syntax-highlighter-CIUakjXU.js";import"./theme-styles-DKJTT3QU.js";const ya=r=>(t,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(r,t)}):customElements.define(r,t)};var Da={};var Na;function Bd(){return Na||(Na=1,(function(){var r={692:function(n,i){var l;(function(u,h){typeof n.exports=="object"?n.exports=u.document?h(u,!0):function(v){if(!v.document)throw new Error("jQuery requires a window with a document");return h(v)}:h(u)})(typeof window<"u"?window:this,function(u,h){var v=[],b=Object.getPrototypeOf,w=v.slice,x=v.flat?function(s){return v.flat.call(s)}:function(s){return v.concat.apply([],s)},P=v.push,O=v.indexOf,I={},R=I.toString,B=I.hasOwnProperty,z=B.toString,W=z.call(Object),K={},F=function(s){return typeof s=="function"&&typeof s.nodeType!="number"&&typeof s.item!="function"},$=function(s){return s!=null&&s===s.window},N=u.document,V={type:!0,src:!0,nonce:!0,noModule:!0};function G(s,f,g){var y,C,T=(g=g||N).createElement("script");if(T.text=s,f)for(y in V)(C=f[y]||f.getAttribute&&f.getAttribute(y))&&T.setAttribute(y,C);g.head.appendChild(T).parentNode.removeChild(T)}function ce(s){return s==null?s+"":typeof s=="object"||typeof s=="function"?I[R.call(s)]||"object":typeof s}var ge="3.6.1",p=function(s,f){return new p.fn.init(s,f)};function ne(s){var f=!!s&&"length"in s&&s.length,g=ce(s);return!F(s)&&!$(s)&&(g==="array"||f===0||typeof f=="number"&&f>0&&f-1 in s)}p.fn=p.prototype={jquery:ge,constructor:p,length:0,toArray:function(){return w.call(this)},get:function(s){return s==null?w.call(this):s<0?this[s+this.length]:this[s]},pushStack:function(s){var f=p.merge(this.constructor(),s);return f.prevObject=this,f},each:function(s){return p.each(this,s)},map:function(s){return this.pushStack(p.map(this,function(f,g){return s.call(f,g,f)}))},slice:function(){return this.pushStack(w.apply(this,arguments))},first:function(){return this.eq(0)},last:function(){return this.eq(-1)},even:function(){return this.pushStack(p.grep(this,function(s,f){return(f+1)%2}))},odd:function(){return this.pushStack(p.grep(this,function(s,f){return f%2}))},eq:function(s){var f=this.length,g=+s+(s<0?f:0);return this.pushStack(g>=0&&g<f?[this[g]]:[])},end:function(){return this.prevObject||this.constructor()},push:P,sort:v.sort,splice:v.splice},p.extend=p.fn.extend=function(){var s,f,g,y,C,T,A=arguments[0]||{},q=1,X=arguments.length,re=!1;for(typeof A=="boolean"&&(re=A,A=arguments[q]||{},q++),typeof A=="object"||F(A)||(A={}),q===X&&(A=this,q--);q<X;q++)if((s=arguments[q])!=null)for(f in s)y=s[f],f!=="__proto__"&&A!==y&&(re&&y&&(p.isPlainObject(y)||(C=Array.isArray(y)))?(g=A[f],T=C&&!Array.isArray(g)?[]:C||p.isPlainObject(g)?g:{},C=!1,A[f]=p.extend(re,T,y)):y!==void 0&&(A[f]=y));return A},p.extend({expando:"jQuery"+(ge+Math.random()).replace(/\D/g,""),isReady:!0,error:function(s){throw new Error(s)},noop:function(){},isPlainObject:function(s){var f,g;return!(!s||R.call(s)!=="[object Object]"||(f=b(s))&&(typeof(g=B.call(f,"constructor")&&f.constructor)!="function"||z.call(g)!==W))},isEmptyObject:function(s){var f;for(f in s)return!1;return!0},globalEval:function(s,f,g){G(s,{nonce:f&&f.nonce},g)},each:function(s,f){var g,y=0;if(ne(s))for(g=s.length;y<g&&f.call(s[y],y,s[y])!==!1;y++);else for(y in s)if(f.call(s[y],y,s[y])===!1)break;return s},makeArray:function(s,f){var g=f||[];return s!=null&&(ne(Object(s))?p.merge(g,typeof s=="string"?[s]:s):P.call(g,s)),g},inArray:function(s,f,g){return f==null?-1:O.call(f,s,g)},merge:function(s,f){for(var g=+f.length,y=0,C=s.length;y<g;y++)s[C++]=f[y];return s.length=C,s},grep:function(s,f,g){for(var y=[],C=0,T=s.length,A=!g;C<T;C++)!f(s[C],C)!==A&&y.push(s[C]);return y},map:function(s,f,g){var y,C,T=0,A=[];if(ne(s))for(y=s.length;T<y;T++)(C=f(s[T],T,g))!=null&&A.push(C);else for(T in s)(C=f(s[T],T,g))!=null&&A.push(C);return x(A)},guid:1,support:K}),typeof Symbol=="function"&&(p.fn[Symbol.iterator]=v[Symbol.iterator]),p.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),function(s,f){I["[object "+f+"]"]=f.toLowerCase()});var de=(function(s){var f,g,y,C,T,A,q,X,re,he,ke,oe,ue,Ge,ut,Xe,Vt,ln,pn,Lt="sizzle"+1*new Date,ht=s.document,Pn=0,xt=0,Yt=zn(),cr=zn(),xi=zn(),kn=zn(),mr=function(M,H){return M===H&&(ke=!0),0},nr={}.hasOwnProperty,En=[],dr=En.pop,Tn=En.push,Gt=En.push,Ln=En.slice,gn=function(M,H){for(var Q=0,ye=M.length;Q<ye;Q++)if(M[Q]===H)return Q;return-1},Vn="checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",gt="[\\x20\\t\\r\\n\\f]",Ot="(?:\\\\[\\da-fA-F]{1,6}"+gt+"?|\\\\[^\\r\\n\\f]|[\\w-]|[^\0-\\x7f])+",an="\\["+gt+"*("+Ot+")(?:"+gt+"*([*^$|!~]?=)"+gt+`*(?:'((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)"|(`+Ot+"))|)"+gt+"*\\]",Rn=":("+Ot+`)(?:\\((('((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)")|((?:\\\\.|[^\\\\()[\\]]|`+an+")*)|.*)\\)|)",Kt=new RegExp(gt+"+","g"),xn=new RegExp("^"+gt+"+|((?:^|[^\\\\])(?:\\\\.)*)"+gt+"+$","g"),vr=new RegExp("^"+gt+"*,"+gt+"*"),ti=new RegExp("^"+gt+"*([>+~]|"+gt+")"+gt+"*"),Ss=new RegExp(gt+"|>"),Cs=new RegExp(Rn),oo=new RegExp("^"+Ot+"$"),Si={ID:new RegExp("^#("+Ot+")"),CLASS:new RegExp("^\\.("+Ot+")"),TAG:new RegExp("^("+Ot+"|[*])"),ATTR:new RegExp("^"+an),PSEUDO:new RegExp("^"+Rn),CHILD:new RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\("+gt+"*(even|odd|(([+-]|)(\\d*)n|)"+gt+"*(?:([+-]|)"+gt+"*(\\d+)|))"+gt+"*\\)|)","i"),bool:new RegExp("^(?:"+Vn+")$","i"),needsContext:new RegExp("^"+gt+"*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\("+gt+"*((?:-\\d)?\\d*)"+gt+"*\\)|)(?=[^-]|$)","i")},Ci=/HTML$/i,so=/^(?:input|select|textarea|button)$/i,Go=/^h\d$/i,Lr=/^[^{]+\{\s*\[native \w/,ao=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,lo=/[+~]/,rr=new RegExp("\\\\[\\da-fA-F]{1,6}"+gt+"?|\\\\([^\\r\\n\\f])","g"),$n=function(M,H){var Q="0x"+M.slice(1)-65536;return H||(Q<0?String.fromCharCode(Q+65536):String.fromCharCode(Q>>10|55296,1023&Q|56320))},_i=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,Rr=function(M,H){return H?M==="\0"?"�":M.slice(0,-1)+"\\"+M.charCodeAt(M.length-1).toString(16)+" ":"\\"+M},Xo=function(){oe()},uo=br(function(M){return M.disabled===!0&&M.nodeName.toLowerCase()==="fieldset"},{dir:"parentNode",next:"legend"});try{Gt.apply(En=Ln.call(ht.childNodes),ht.childNodes),En[ht.childNodes.length].nodeType}catch{Gt={apply:En.length?function(H,Q){Tn.apply(H,Ln.call(Q))}:function(H,Q){for(var ye=H.length,te=0;H[ye++]=Q[te++];);H.length=ye-1}}}function Ut(M,H,Q,ye){var te,Ce,Ee,$e,qe,mt,vt,ft=H&&H.ownerDocument,St=H?H.nodeType:9;if(Q=Q||[],typeof M!="string"||!M||St!==1&&St!==9&&St!==11)return Q;if(!ye&&(oe(H),H=H||ue,ut)){if(St!==11&&(qe=ao.exec(M)))if(te=qe[1]){if(St===9){if(!(Ee=H.getElementById(te)))return Q;if(Ee.id===te)return Q.push(Ee),Q}else if(ft&&(Ee=ft.getElementById(te))&&pn(H,Ee)&&Ee.id===te)return Q.push(Ee),Q}else{if(qe[2])return Gt.apply(Q,H.getElementsByTagName(M)),Q;if((te=qe[3])&&g.getElementsByClassName&&H.getElementsByClassName)return Gt.apply(Q,H.getElementsByClassName(te)),Q}if(g.qsa&&!kn[M+" "]&&(!Xe||!Xe.test(M))&&(St!==1||H.nodeName.toLowerCase()!=="object")){if(vt=M,ft=H,St===1&&(Ss.test(M)||ti.test(M))){for((ft=lo.test(M)&&Ei(H.parentNode)||H)===H&&g.scope||(($e=H.getAttribute("id"))?$e=$e.replace(_i,Rr):H.setAttribute("id",$e=Lt)),Ce=(mt=A(M)).length;Ce--;)mt[Ce]=($e?"#"+$e:":scope")+" "+Ti(mt[Ce]);vt=mt.join(",")}try{return Gt.apply(Q,ft.querySelectorAll(vt)),Q}catch{kn(M,!0)}finally{$e===Lt&&H.removeAttribute("id")}}}return X(M.replace(xn,"$1"),H,Q,ye)}function zn(){var M=[];return function H(Q,ye){return M.push(Q+" ")>y.cacheLength&&delete H[M.shift()],H[Q+" "]=ye}}function Bn(M){return M[Lt]=!0,M}function Fn(M){var H=ue.createElement("fieldset");try{return!!M(H)}catch{return!1}finally{H.parentNode&&H.parentNode.removeChild(H),H=null}}function Pi(M,H){for(var Q=M.split("|"),ye=Q.length;ye--;)y.attrHandle[Q[ye]]=H}function cn(M,H){var Q=H&&M,ye=Q&&M.nodeType===1&&H.nodeType===1&&M.sourceIndex-H.sourceIndex;if(ye)return ye;if(Q){for(;Q=Q.nextSibling;)if(Q===H)return-1}return M?1:-1}function _s(M){return function(H){return H.nodeName.toLowerCase()==="input"&&H.type===M}}function Zo(M){return function(H){var Q=H.nodeName.toLowerCase();return(Q==="input"||Q==="button")&&H.type===M}}function co(M){return function(H){return"form"in H?H.parentNode&&H.disabled===!1?"label"in H?"label"in H.parentNode?H.parentNode.disabled===M:H.disabled===M:H.isDisabled===M||H.isDisabled!==!M&&uo(H)===M:H.disabled===M:"label"in H&&H.disabled===M}}function Jt(M){return Bn(function(H){return H=+H,Bn(function(Q,ye){for(var te,Ce=M([],Q.length,H),Ee=Ce.length;Ee--;)Q[te=Ce[Ee]]&&(Q[te]=!(ye[te]=Q[te]))})})}function Ei(M){return M&&M.getElementsByTagName!==void 0&&M}for(f in g=Ut.support={},T=Ut.isXML=function(M){var H=M&&M.namespaceURI,Q=M&&(M.ownerDocument||M).documentElement;return!Ci.test(H||Q&&Q.nodeName||"HTML")},oe=Ut.setDocument=function(M){var H,Q,ye=M?M.ownerDocument||M:ht;return ye!=ue&&ye.nodeType===9&&ye.documentElement&&(Ge=(ue=ye).documentElement,ut=!T(ue),ht!=ue&&(Q=ue.defaultView)&&Q.top!==Q&&(Q.addEventListener?Q.addEventListener("unload",Xo,!1):Q.attachEvent&&Q.attachEvent("onunload",Xo)),g.scope=Fn(function(te){return Ge.appendChild(te).appendChild(ue.createElement("div")),te.querySelectorAll!==void 0&&!te.querySelectorAll(":scope fieldset div").length}),g.attributes=Fn(function(te){return te.className="i",!te.getAttribute("className")}),g.getElementsByTagName=Fn(function(te){return te.appendChild(ue.createComment("")),!te.getElementsByTagName("*").length}),g.getElementsByClassName=Lr.test(ue.getElementsByClassName),g.getById=Fn(function(te){return Ge.appendChild(te).id=Lt,!ue.getElementsByName||!ue.getElementsByName(Lt).length}),g.getById?(y.filter.ID=function(te){var Ce=te.replace(rr,$n);return function(Ee){return Ee.getAttribute("id")===Ce}},y.find.ID=function(te,Ce){if(Ce.getElementById!==void 0&&ut){var Ee=Ce.getElementById(te);return Ee?[Ee]:[]}}):(y.filter.ID=function(te){var Ce=te.replace(rr,$n);return function(Ee){var $e=Ee.getAttributeNode!==void 0&&Ee.getAttributeNode("id");return $e&&$e.value===Ce}},y.find.ID=function(te,Ce){if(Ce.getElementById!==void 0&&ut){var Ee,$e,qe,mt=Ce.getElementById(te);if(mt){if((Ee=mt.getAttributeNode("id"))&&Ee.value===te)return[mt];for(qe=Ce.getElementsByName(te),$e=0;mt=qe[$e++];)if((Ee=mt.getAttributeNode("id"))&&Ee.value===te)return[mt]}return[]}}),y.find.TAG=g.getElementsByTagName?function(te,Ce){return Ce.getElementsByTagName!==void 0?Ce.getElementsByTagName(te):g.qsa?Ce.querySelectorAll(te):void 0}:function(te,Ce){var Ee,$e=[],qe=0,mt=Ce.getElementsByTagName(te);if(te==="*"){for(;Ee=mt[qe++];)Ee.nodeType===1&&$e.push(Ee);return $e}return mt},y.find.CLASS=g.getElementsByClassName&&function(te,Ce){if(Ce.getElementsByClassName!==void 0&&ut)return Ce.getElementsByClassName(te)},Vt=[],Xe=[],(g.qsa=Lr.test(ue.querySelectorAll))&&(Fn(function(te){var Ce;Ge.appendChild(te).innerHTML="<a id='"+Lt+"'></a><select id='"+Lt+"-\r\\' msallowcapture=''><option selected=''></option></select>",te.querySelectorAll("[msallowcapture^='']").length&&Xe.push("[*^$]="+gt+`*(?:''|"")`),te.querySelectorAll("[selected]").length||Xe.push("\\["+gt+"*(?:value|"+Vn+")"),te.querySelectorAll("[id~="+Lt+"-]").length||Xe.push("~="),(Ce=ue.createElement("input")).setAttribute("name",""),te.appendChild(Ce),te.querySelectorAll("[name='']").length||Xe.push("\\["+gt+"*name"+gt+"*="+gt+`*(?:''|"")`),te.querySelectorAll(":checked").length||Xe.push(":checked"),te.querySelectorAll("a#"+Lt+"+*").length||Xe.push(".#.+[+~]"),te.querySelectorAll("\\\f"),Xe.push("[\\r\\n\\f]")}),Fn(function(te){te.innerHTML="<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>";var Ce=ue.createElement("input");Ce.setAttribute("type","hidden"),te.appendChild(Ce).setAttribute("name","D"),te.querySelectorAll("[name=d]").length&&Xe.push("name"+gt+"*[*^$|!~]?="),te.querySelectorAll(":enabled").length!==2&&Xe.push(":enabled",":disabled"),Ge.appendChild(te).disabled=!0,te.querySelectorAll(":disabled").length!==2&&Xe.push(":enabled",":disabled"),te.querySelectorAll("*,:x"),Xe.push(",.*:")})),(g.matchesSelector=Lr.test(ln=Ge.matches||Ge.webkitMatchesSelector||Ge.mozMatchesSelector||Ge.oMatchesSelector||Ge.msMatchesSelector))&&Fn(function(te){g.disconnectedMatch=ln.call(te,"*"),ln.call(te,"[s!='']:x"),Vt.push("!=",Rn)}),Xe=Xe.length&&new RegExp(Xe.join("|")),Vt=Vt.length&&new RegExp(Vt.join("|")),H=Lr.test(Ge.compareDocumentPosition),pn=H||Lr.test(Ge.contains)?function(te,Ce){var Ee=te.nodeType===9?te.documentElement:te,$e=Ce&&Ce.parentNode;return te===$e||!(!$e||$e.nodeType!==1||!(Ee.contains?Ee.contains($e):te.compareDocumentPosition&&16&te.compareDocumentPosition($e)))}:function(te,Ce){if(Ce){for(;Ce=Ce.parentNode;)if(Ce===te)return!0}return!1},mr=H?function(te,Ce){if(te===Ce)return ke=!0,0;var Ee=!te.compareDocumentPosition-!Ce.compareDocumentPosition;return Ee||(1&(Ee=(te.ownerDocument||te)==(Ce.ownerDocument||Ce)?te.compareDocumentPosition(Ce):1)||!g.sortDetached&&Ce.compareDocumentPosition(te)===Ee?te==ue||te.ownerDocument==ht&&pn(ht,te)?-1:Ce==ue||Ce.ownerDocument==ht&&pn(ht,Ce)?1:he?gn(he,te)-gn(he,Ce):0:4&Ee?-1:1)}:function(te,Ce){if(te===Ce)return ke=!0,0;var Ee,$e=0,qe=te.parentNode,mt=Ce.parentNode,vt=[te],ft=[Ce];if(!qe||!mt)return te==ue?-1:Ce==ue?1:qe?-1:mt?1:he?gn(he,te)-gn(he,Ce):0;if(qe===mt)return cn(te,Ce);for(Ee=te;Ee=Ee.parentNode;)vt.unshift(Ee);for(Ee=Ce;Ee=Ee.parentNode;)ft.unshift(Ee);for(;vt[$e]===ft[$e];)$e++;return $e?cn(vt[$e],ft[$e]):vt[$e]==ht?-1:ft[$e]==ht?1:0}),ue},Ut.matches=function(M,H){return Ut(M,null,null,H)},Ut.matchesSelector=function(M,H){if(oe(M),g.matchesSelector&&ut&&!kn[H+" "]&&(!Vt||!Vt.test(H))&&(!Xe||!Xe.test(H)))try{var Q=ln.call(M,H);if(Q||g.disconnectedMatch||M.document&&M.document.nodeType!==11)return Q}catch{kn(H,!0)}return Ut(H,ue,null,[M]).length>0},Ut.contains=function(M,H){return(M.ownerDocument||M)!=ue&&oe(M),pn(M,H)},Ut.attr=function(M,H){(M.ownerDocument||M)!=ue&&oe(M);var Q=y.attrHandle[H.toLowerCase()],ye=Q&&nr.call(y.attrHandle,H.toLowerCase())?Q(M,H,!ut):void 0;return ye!==void 0?ye:g.attributes||!ut?M.getAttribute(H):(ye=M.getAttributeNode(H))&&ye.specified?ye.value:null},Ut.escape=function(M){return(M+"").replace(_i,Rr)},Ut.error=function(M){throw new Error("Syntax error, unrecognized expression: "+M)},Ut.uniqueSort=function(M){var H,Q=[],ye=0,te=0;if(ke=!g.detectDuplicates,he=!g.sortStable&&M.slice(0),M.sort(mr),ke){for(;H=M[te++];)H===M[te]&&(ye=Q.push(te));for(;ye--;)M.splice(Q[ye],1)}return he=null,M},C=Ut.getText=function(M){var H,Q="",ye=0,te=M.nodeType;if(te){if(te===1||te===9||te===11){if(typeof M.textContent=="string")return M.textContent;for(M=M.firstChild;M;M=M.nextSibling)Q+=C(M)}else if(te===3||te===4)return M.nodeValue}else for(;H=M[ye++];)Q+=C(H);return Q},y=Ut.selectors={cacheLength:50,createPseudo:Bn,match:Si,attrHandle:{},find:{},relative:{">":{dir:"parentNode",first:!0}," ":{dir:"parentNode"},"+":{dir:"previousSibling",first:!0},"~":{dir:"previousSibling"}},preFilter:{ATTR:function(M){return M[1]=M[1].replace(rr,$n),M[3]=(M[3]||M[4]||M[5]||"").replace(rr,$n),M[2]==="~="&&(M[3]=" "+M[3]+" "),M.slice(0,4)},CHILD:function(M){return M[1]=M[1].toLowerCase(),M[1].slice(0,3)==="nth"?(M[3]||Ut.error(M[0]),M[4]=+(M[4]?M[5]+(M[6]||1):2*(M[3]==="even"||M[3]==="odd")),M[5]=+(M[7]+M[8]||M[3]==="odd")):M[3]&&Ut.error(M[0]),M},PSEUDO:function(M){var H,Q=!M[6]&&M[2];return Si.CHILD.test(M[0])?null:(M[3]?M[2]=M[4]||M[5]||"":Q&&Cs.test(Q)&&(H=A(Q,!0))&&(H=Q.indexOf(")",Q.length-H)-Q.length)&&(M[0]=M[0].slice(0,H),M[2]=Q.slice(0,H)),M.slice(0,3))}},filter:{TAG:function(M){var H=M.replace(rr,$n).toLowerCase();return M==="*"?function(){return!0}:function(Q){return Q.nodeName&&Q.nodeName.toLowerCase()===H}},CLASS:function(M){var H=Yt[M+" "];return H||(H=new RegExp("(^|"+gt+")"+M+"("+gt+"|$)"))&&Yt(M,function(Q){return H.test(typeof Q.className=="string"&&Q.className||Q.getAttribute!==void 0&&Q.getAttribute("class")||"")})},ATTR:function(M,H,Q){return function(ye){var te=Ut.attr(ye,M);return te==null?H==="!=":!H||(te+="",H==="="?te===Q:H==="!="?te!==Q:H==="^="?Q&&te.indexOf(Q)===0:H==="*="?Q&&te.indexOf(Q)>-1:H==="$="?Q&&te.slice(-Q.length)===Q:H==="~="?(" "+te.replace(Kt," ")+" ").indexOf(Q)>-1:H==="|="&&(te===Q||te.slice(0,Q.length+1)===Q+"-"))}},CHILD:function(M,H,Q,ye,te){var Ce=M.slice(0,3)!=="nth",Ee=M.slice(-4)!=="last",$e=H==="of-type";return ye===1&&te===0?function(qe){return!!qe.parentNode}:function(qe,mt,vt){var ft,St,Qt,yt,nn,It,mn=Ce!==Ee?"nextSibling":"previousSibling",Dt=qe.parentNode,Gn=$e&&qe.nodeName.toLowerCase(),qt=!vt&&!$e,rn=!1;if(Dt){if(Ce){for(;mn;){for(yt=qe;yt=yt[mn];)if($e?yt.nodeName.toLowerCase()===Gn:yt.nodeType===1)return!1;It=mn=M==="only"&&!It&&"nextSibling"}return!0}if(It=[Ee?Dt.firstChild:Dt.lastChild],Ee&&qt){for(rn=(nn=(ft=(St=(Qt=(yt=Dt)[Lt]||(yt[Lt]={}))[yt.uniqueID]||(Qt[yt.uniqueID]={}))[M]||[])[0]===Pn&&ft[1])&&ft[2],yt=nn&&Dt.childNodes[nn];yt=++nn&&yt&&yt[mn]||(rn=nn=0)||It.pop();)if(yt.nodeType===1&&++rn&&yt===qe){St[M]=[Pn,nn,rn];break}}else if(qt&&(rn=nn=(ft=(St=(Qt=(yt=qe)[Lt]||(yt[Lt]={}))[yt.uniqueID]||(Qt[yt.uniqueID]={}))[M]||[])[0]===Pn&&ft[1]),rn===!1)for(;(yt=++nn&&yt&&yt[mn]||(rn=nn=0)||It.pop())&&(($e?yt.nodeName.toLowerCase()!==Gn:yt.nodeType!==1)||!++rn||(qt&&((St=(Qt=yt[Lt]||(yt[Lt]={}))[yt.uniqueID]||(Qt[yt.uniqueID]={}))[M]=[Pn,rn]),yt!==qe)););return(rn-=te)===ye||rn%ye===0&&rn/ye>=0}}},PSEUDO:function(M,H){var Q,ye=y.pseudos[M]||y.setFilters[M.toLowerCase()]||Ut.error("unsupported pseudo: "+M);return ye[Lt]?ye(H):ye.length>1?(Q=[M,M,"",H],y.setFilters.hasOwnProperty(M.toLowerCase())?Bn(function(te,Ce){for(var Ee,$e=ye(te,H),qe=$e.length;qe--;)te[Ee=gn(te,$e[qe])]=!(Ce[Ee]=$e[qe])}):function(te){return ye(te,0,Q)}):ye}},pseudos:{not:Bn(function(M){var H=[],Q=[],ye=q(M.replace(xn,"$1"));return ye[Lt]?Bn(function(te,Ce,Ee,$e){for(var qe,mt=ye(te,null,$e,[]),vt=te.length;vt--;)(qe=mt[vt])&&(te[vt]=!(Ce[vt]=qe))}):function(te,Ce,Ee){return H[0]=te,ye(H,null,Ee,Q),H[0]=null,!Q.pop()}}),has:Bn(function(M){return function(H){return Ut(M,H).length>0}}),contains:Bn(function(M){return M=M.replace(rr,$n),function(H){return(H.textContent||C(H)).indexOf(M)>-1}}),lang:Bn(function(M){return oo.test(M||"")||Ut.error("unsupported lang: "+M),M=M.replace(rr,$n).toLowerCase(),function(H){var Q;do if(Q=ut?H.lang:H.getAttribute("xml:lang")||H.getAttribute("lang"))return(Q=Q.toLowerCase())===M||Q.indexOf(M+"-")===0;while((H=H.parentNode)&&H.nodeType===1);return!1}}),target:function(M){var H=s.location&&s.location.hash;return H&&H.slice(1)===M.id},root:function(M){return M===Ge},focus:function(M){return M===ue.activeElement&&(!ue.hasFocus||ue.hasFocus())&&!!(M.type||M.href||~M.tabIndex)},enabled:co(!1),disabled:co(!0),checked:function(M){var H=M.nodeName.toLowerCase();return H==="input"&&!!M.checked||H==="option"&&!!M.selected},selected:function(M){return M.parentNode&&M.parentNode.selectedIndex,M.selected===!0},empty:function(M){for(M=M.firstChild;M;M=M.nextSibling)if(M.nodeType<6)return!1;return!0},parent:function(M){return!y.pseudos.empty(M)},header:function(M){return Go.test(M.nodeName)},input:function(M){return so.test(M.nodeName)},button:function(M){var H=M.nodeName.toLowerCase();return H==="input"&&M.type==="button"||H==="button"},text:function(M){var H;return M.nodeName.toLowerCase()==="input"&&M.type==="text"&&((H=M.getAttribute("type"))==null||H.toLowerCase()==="text")},first:Jt(function(){return[0]}),last:Jt(function(M,H){return[H-1]}),eq:Jt(function(M,H,Q){return[Q<0?Q+H:Q]}),even:Jt(function(M,H){for(var Q=0;Q<H;Q+=2)M.push(Q);return M}),odd:Jt(function(M,H){for(var Q=1;Q<H;Q+=2)M.push(Q);return M}),lt:Jt(function(M,H,Q){for(var ye=Q<0?Q+H:Q>H?H:Q;--ye>=0;)M.push(ye);return M}),gt:Jt(function(M,H,Q){for(var ye=Q<0?Q+H:Q;++ye<H;)M.push(ye);return M})}},y.pseudos.nth=y.pseudos.eq,{radio:!0,checkbox:!0,file:!0,password:!0,image:!0})y.pseudos[f]=_s(f);for(f in{submit:!0,reset:!0})y.pseudos[f]=Zo(f);function Yo(){}function Ti(M){for(var H=0,Q=M.length,ye="";H<Q;H++)ye+=M[H].value;return ye}function br(M,H,Q){var ye=H.dir,te=H.next,Ce=te||ye,Ee=Q&&Ce==="parentNode",$e=xt++;return H.first?function(qe,mt,vt){for(;qe=qe[ye];)if(qe.nodeType===1||Ee)return M(qe,mt,vt);return!1}:function(qe,mt,vt){var ft,St,Qt,yt=[Pn,$e];if(vt){for(;qe=qe[ye];)if((qe.nodeType===1||Ee)&&M(qe,mt,vt))return!0}else for(;qe=qe[ye];)if(qe.nodeType===1||Ee)if(St=(Qt=qe[Lt]||(qe[Lt]={}))[qe.uniqueID]||(Qt[qe.uniqueID]={}),te&&te===qe.nodeName.toLowerCase())qe=qe[ye]||qe;else{if((ft=St[Ce])&&ft[0]===Pn&&ft[1]===$e)return yt[2]=ft[2];if(St[Ce]=yt,yt[2]=M(qe,mt,vt))return!0}return!1}}function $r(M){return M.length>1?function(H,Q,ye){for(var te=M.length;te--;)if(!M[te](H,Q,ye))return!1;return!0}:M[0]}function yr(M,H,Q,ye,te){for(var Ce,Ee=[],$e=0,qe=M.length,mt=H!=null;$e<qe;$e++)(Ce=M[$e])&&(Q&&!Q(Ce,ye,te)||(Ee.push(Ce),mt&&H.push($e)));return Ee}function Oi(M,H,Q,ye,te,Ce){return ye&&!ye[Lt]&&(ye=Oi(ye)),te&&!te[Lt]&&(te=Oi(te,Ce)),Bn(function(Ee,$e,qe,mt){var vt,ft,St,Qt=[],yt=[],nn=$e.length,It=Ee||(function(Gn,qt,rn){for(var Dn=0,ni=qt.length;Dn<ni;Dn++)Ut(Gn,qt[Dn],rn);return rn})(H||"*",qe.nodeType?[qe]:qe,[]),mn=!M||!Ee&&H?It:yr(It,Qt,M,qe,mt),Dt=Q?te||(Ee?M:nn||ye)?[]:$e:mn;if(Q&&Q(mn,Dt,qe,mt),ye)for(vt=yr(Dt,yt),ye(vt,[],qe,mt),ft=vt.length;ft--;)(St=vt[ft])&&(Dt[yt[ft]]=!(mn[yt[ft]]=St));if(Ee){if(te||M){if(te){for(vt=[],ft=Dt.length;ft--;)(St=Dt[ft])&&vt.push(mn[ft]=St);te(null,Dt=[],vt,mt)}for(ft=Dt.length;ft--;)(St=Dt[ft])&&(vt=te?gn(Ee,St):Qt[ft])>-1&&(Ee[vt]=!($e[vt]=St))}}else Dt=yr(Dt===$e?Dt.splice(nn,Dt.length):Dt),te?te(null,$e,Dt,mt):Gt.apply($e,Dt)})}function Ai(M){for(var H,Q,ye,te=M.length,Ce=y.relative[M[0].type],Ee=Ce||y.relative[" "],$e=Ce?1:0,qe=br(function(ft){return ft===H},Ee,!0),mt=br(function(ft){return gn(H,ft)>-1},Ee,!0),vt=[function(ft,St,Qt){var yt=!Ce&&(Qt||St!==re)||((H=St).nodeType?qe(ft,St,Qt):mt(ft,St,Qt));return H=null,yt}];$e<te;$e++)if(Q=y.relative[M[$e].type])vt=[br($r(vt),Q)];else{if((Q=y.filter[M[$e].type].apply(null,M[$e].matches))[Lt]){for(ye=++$e;ye<te&&!y.relative[M[ye].type];ye++);return Oi($e>1&&$r(vt),$e>1&&Ti(M.slice(0,$e-1).concat({value:M[$e-2].type===" "?"*":""})).replace(xn,"$1"),Q,$e<ye&&Ai(M.slice($e,ye)),ye<te&&Ai(M=M.slice(ye)),ye<te&&Ti(M))}vt.push(Q)}return $r(vt)}return Yo.prototype=y.filters=y.pseudos,y.setFilters=new Yo,A=Ut.tokenize=function(M,H){var Q,ye,te,Ce,Ee,$e,qe,mt=cr[M+" "];if(mt)return H?0:mt.slice(0);for(Ee=M,$e=[],qe=y.preFilter;Ee;){for(Ce in Q&&!(ye=vr.exec(Ee))||(ye&&(Ee=Ee.slice(ye[0].length)||Ee),$e.push(te=[])),Q=!1,(ye=ti.exec(Ee))&&(Q=ye.shift(),te.push({value:Q,type:ye[0].replace(xn," ")}),Ee=Ee.slice(Q.length)),y.filter)!(ye=Si[Ce].exec(Ee))||qe[Ce]&&!(ye=qe[Ce](ye))||(Q=ye.shift(),te.push({value:Q,type:Ce,matches:ye}),Ee=Ee.slice(Q.length));if(!Q)break}return H?Ee.length:Ee?Ut.error(M):cr(M,$e).slice(0)},q=Ut.compile=function(M,H){var Q,ye=[],te=[],Ce=xi[M+" "];if(!Ce){for(H||(H=A(M)),Q=H.length;Q--;)(Ce=Ai(H[Q]))[Lt]?ye.push(Ce):te.push(Ce);Ce=xi(M,(function(Ee,$e){var qe=$e.length>0,mt=Ee.length>0,vt=function(ft,St,Qt,yt,nn){var It,mn,Dt,Gn=0,qt="0",rn=ft&&[],Dn=[],ni=re,ho=ft||mt&&y.find.TAG("*",nn),Ko=Pn+=ni==null?1:Math.random()||.1,jr=ho.length;for(nn&&(re=St==ue||St||nn);qt!==jr&&(It=ho[qt])!=null;qt++){if(mt&&It){for(mn=0,St||It.ownerDocument==ue||(oe(It),Qt=!ut);Dt=Ee[mn++];)if(Dt(It,St||ue,Qt)){yt.push(It);break}nn&&(Pn=Ko)}qe&&((It=!Dt&&It)&&Gn--,ft&&rn.push(It))}if(Gn+=qt,qe&&qt!==Gn){for(mn=0;Dt=$e[mn++];)Dt(rn,Dn,St,Qt);if(ft){if(Gn>0)for(;qt--;)rn[qt]||Dn[qt]||(Dn[qt]=dr.call(yt));Dn=yr(Dn)}Gt.apply(yt,Dn),nn&&!ft&&Dn.length>0&&Gn+$e.length>1&&Ut.uniqueSort(yt)}return nn&&(Pn=Ko,re=ni),rn};return qe?Bn(vt):vt})(te,ye)),Ce.selector=M}return Ce},X=Ut.select=function(M,H,Q,ye){var te,Ce,Ee,$e,qe,mt=typeof M=="function"&&M,vt=!ye&&A(M=mt.selector||M);if(Q=Q||[],vt.length===1){if((Ce=vt[0]=vt[0].slice(0)).length>2&&(Ee=Ce[0]).type==="ID"&&H.nodeType===9&&ut&&y.relative[Ce[1].type]){if(!(H=(y.find.ID(Ee.matches[0].replace(rr,$n),H)||[])[0]))return Q;mt&&(H=H.parentNode),M=M.slice(Ce.shift().value.length)}for(te=Si.needsContext.test(M)?0:Ce.length;te--&&(Ee=Ce[te],!y.relative[$e=Ee.type]);)if((qe=y.find[$e])&&(ye=qe(Ee.matches[0].replace(rr,$n),lo.test(Ce[0].type)&&Ei(H.parentNode)||H))){if(Ce.splice(te,1),!(M=ye.length&&Ti(Ce)))return Gt.apply(Q,ye),Q;break}}return(mt||q(M,vt))(ye,H,!ut,Q,!H||lo.test(M)&&Ei(H.parentNode)||H),Q},g.sortStable=Lt.split("").sort(mr).join("")===Lt,g.detectDuplicates=!!ke,oe(),g.sortDetached=Fn(function(M){return 1&M.compareDocumentPosition(ue.createElement("fieldset"))}),Fn(function(M){return M.innerHTML="<a href='#'></a>",M.firstChild.getAttribute("href")==="#"})||Pi("type|href|height|width",function(M,H,Q){if(!Q)return M.getAttribute(H,H.toLowerCase()==="type"?1:2)}),g.attributes&&Fn(function(M){return M.innerHTML="<input/>",M.firstChild.setAttribute("value",""),M.firstChild.getAttribute("value")===""})||Pi("value",function(M,H,Q){if(!Q&&M.nodeName.toLowerCase()==="input")return M.defaultValue}),Fn(function(M){return M.getAttribute("disabled")==null})||Pi(Vn,function(M,H,Q){var ye;if(!Q)return M[H]===!0?H.toLowerCase():(ye=M.getAttributeNode(H))&&ye.specified?ye.value:null}),Ut})(u);p.find=de,p.expr=de.selectors,p.expr[":"]=p.expr.pseudos,p.uniqueSort=p.unique=de.uniqueSort,p.text=de.getText,p.isXMLDoc=de.isXML,p.contains=de.contains,p.escapeSelector=de.escape;var se=function(s,f,g){for(var y=[],C=g!==void 0;(s=s[f])&&s.nodeType!==9;)if(s.nodeType===1){if(C&&p(s).is(g))break;y.push(s)}return y},ee=function(s,f){for(var g=[];s;s=s.nextSibling)s.nodeType===1&&s!==f&&g.push(s);return g},U=p.expr.match.needsContext;function Z(s,f){return s.nodeName&&s.nodeName.toLowerCase()===f.toLowerCase()}var L=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i;function pe(s,f,g){return F(f)?p.grep(s,function(y,C){return!!f.call(y,C,y)!==g}):f.nodeType?p.grep(s,function(y){return y===f!==g}):typeof f!="string"?p.grep(s,function(y){return O.call(f,y)>-1!==g}):p.filter(f,s,g)}p.filter=function(s,f,g){var y=f[0];return g&&(s=":not("+s+")"),f.length===1&&y.nodeType===1?p.find.matchesSelector(y,s)?[y]:[]:p.find.matches(s,p.grep(f,function(C){return C.nodeType===1}))},p.fn.extend({find:function(s){var f,g,y=this.length,C=this;if(typeof s!="string")return this.pushStack(p(s).filter(function(){for(f=0;f<y;f++)if(p.contains(C[f],this))return!0}));for(g=this.pushStack([]),f=0;f<y;f++)p.find(s,C[f],g);return y>1?p.uniqueSort(g):g},filter:function(s){return this.pushStack(pe(this,s||[],!1))},not:function(s){return this.pushStack(pe(this,s||[],!0))},is:function(s){return!!pe(this,typeof s=="string"&&U.test(s)?p(s):s||[],!1).length}});var Ie,je=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;(p.fn.init=function(s,f,g){var y,C;if(!s)return this;if(g=g||Ie,typeof s=="string"){if(!(y=s[0]==="<"&&s[s.length-1]===">"&&s.length>=3?[null,s,null]:je.exec(s))||!y[1]&&f)return!f||f.jquery?(f||g).find(s):this.constructor(f).find(s);if(y[1]){if(f=f instanceof p?f[0]:f,p.merge(this,p.parseHTML(y[1],f&&f.nodeType?f.ownerDocument||f:N,!0)),L.test(y[1])&&p.isPlainObject(f))for(y in f)F(this[y])?this[y](f[y]):this.attr(y,f[y]);return this}return(C=N.getElementById(y[2]))&&(this[0]=C,this.length=1),this}return s.nodeType?(this[0]=s,this.length=1,this):F(s)?g.ready!==void 0?g.ready(s):s(p):p.makeArray(s,this)}).prototype=p.fn,Ie=p(N);var tt=/^(?:parents|prev(?:Until|All))/,Ve={children:!0,contents:!0,next:!0,prev:!0};function ve(s,f){for(;(s=s[f])&&s.nodeType!==1;);return s}p.fn.extend({has:function(s){var f=p(s,this),g=f.length;return this.filter(function(){for(var y=0;y<g;y++)if(p.contains(this,f[y]))return!0})},closest:function(s,f){var g,y=0,C=this.length,T=[],A=typeof s!="string"&&p(s);if(!U.test(s)){for(;y<C;y++)for(g=this[y];g&&g!==f;g=g.parentNode)if(g.nodeType<11&&(A?A.index(g)>-1:g.nodeType===1&&p.find.matchesSelector(g,s))){T.push(g);break}}return this.pushStack(T.length>1?p.uniqueSort(T):T)},index:function(s){return s?typeof s=="string"?O.call(p(s),this[0]):O.call(this,s.jquery?s[0]:s):this[0]&&this[0].parentNode?this.first().prevAll().length:-1},add:function(s,f){return this.pushStack(p.uniqueSort(p.merge(this.get(),p(s,f))))},addBack:function(s){return this.add(s==null?this.prevObject:this.prevObject.filter(s))}}),p.each({parent:function(s){var f=s.parentNode;return f&&f.nodeType!==11?f:null},parents:function(s){return se(s,"parentNode")},parentsUntil:function(s,f,g){return se(s,"parentNode",g)},next:function(s){return ve(s,"nextSibling")},prev:function(s){return ve(s,"previousSibling")},nextAll:function(s){return se(s,"nextSibling")},prevAll:function(s){return se(s,"previousSibling")},nextUntil:function(s,f,g){return se(s,"nextSibling",g)},prevUntil:function(s,f,g){return se(s,"previousSibling",g)},siblings:function(s){return ee((s.parentNode||{}).firstChild,s)},children:function(s){return ee(s.firstChild)},contents:function(s){return s.contentDocument!=null&&b(s.contentDocument)?s.contentDocument:(Z(s,"template")&&(s=s.content||s),p.merge([],s.childNodes))}},function(s,f){p.fn[s]=function(g,y){var C=p.map(this,f,g);return s.slice(-5)!=="Until"&&(y=g),y&&typeof y=="string"&&(C=p.filter(y,C)),this.length>1&&(Ve[s]||p.uniqueSort(C),tt.test(s)&&C.reverse()),this.pushStack(C)}});var Ye=/[^\x20\t\r\n\f]+/g;function kt(s){return s}function nt(s){throw s}function Pt(s,f,g,y){var C;try{s&&F(C=s.promise)?C.call(s).done(f).fail(g):s&&F(C=s.then)?C.call(s,f,g):f.apply(void 0,[s].slice(y))}catch(T){g.apply(void 0,[T])}}p.Callbacks=function(s){s=typeof s=="string"?(function(he){var ke={};return p.each(he.match(Ye)||[],function(oe,ue){ke[ue]=!0}),ke})(s):p.extend({},s);var f,g,y,C,T=[],A=[],q=-1,X=function(){for(C=C||s.once,y=f=!0;A.length;q=-1)for(g=A.shift();++q<T.length;)T[q].apply(g[0],g[1])===!1&&s.stopOnFalse&&(q=T.length,g=!1);s.memory||(g=!1),f=!1,C&&(T=g?[]:"")},re={add:function(){return T&&(g&&!f&&(q=T.length-1,A.push(g)),(function he(ke){p.each(ke,function(oe,ue){F(ue)?s.unique&&re.has(ue)||T.push(ue):ue&&ue.length&&ce(ue)!=="string"&&he(ue)})})(arguments),g&&!f&&X()),this},remove:function(){return p.each(arguments,function(he,ke){for(var oe;(oe=p.inArray(ke,T,oe))>-1;)T.splice(oe,1),oe<=q&&q--}),this},has:function(he){return he?p.inArray(he,T)>-1:T.length>0},empty:function(){return T&&(T=[]),this},disable:function(){return C=A=[],T=g="",this},disabled:function(){return!T},lock:function(){return C=A=[],g||f||(T=g=""),this},locked:function(){return!!C},fireWith:function(he,ke){return C||(ke=[he,(ke=ke||[]).slice?ke.slice():ke],A.push(ke),f||X()),this},fire:function(){return re.fireWith(this,arguments),this},fired:function(){return!!y}};return re},p.extend({Deferred:function(s){var f=[["notify","progress",p.Callbacks("memory"),p.Callbacks("memory"),2],["resolve","done",p.Callbacks("once memory"),p.Callbacks("once memory"),0,"resolved"],["reject","fail",p.Callbacks("once memory"),p.Callbacks("once memory"),1,"rejected"]],g="pending",y={state:function(){return g},always:function(){return C.done(arguments).fail(arguments),this},catch:function(T){return y.then(null,T)},pipe:function(){var T=arguments;return p.Deferred(function(A){p.each(f,function(q,X){var re=F(T[X[4]])&&T[X[4]];C[X[1]](function(){var he=re&&re.apply(this,arguments);he&&F(he.promise)?he.promise().progress(A.notify).done(A.resolve).fail(A.reject):A[X[0]+"With"](this,re?[he]:arguments)})}),T=null}).promise()},then:function(T,A,q){var X=0;function re(he,ke,oe,ue){return function(){var Ge=this,ut=arguments,Xe=function(){var ln,pn;if(!(he<X)){if((ln=oe.apply(Ge,ut))===ke.promise())throw new TypeError("Thenable self-resolution");pn=ln&&(typeof ln=="object"||typeof ln=="function")&&ln.then,F(pn)?ue?pn.call(ln,re(X,ke,kt,ue),re(X,ke,nt,ue)):(X++,pn.call(ln,re(X,ke,kt,ue),re(X,ke,nt,ue),re(X,ke,kt,ke.notifyWith))):(oe!==kt&&(Ge=void 0,ut=[ln]),(ue||ke.resolveWith)(Ge,ut))}},Vt=ue?Xe:function(){try{Xe()}catch(ln){p.Deferred.exceptionHook&&p.Deferred.exceptionHook(ln,Vt.stackTrace),he+1>=X&&(oe!==nt&&(Ge=void 0,ut=[ln]),ke.rejectWith(Ge,ut))}};he?Vt():(p.Deferred.getStackHook&&(Vt.stackTrace=p.Deferred.getStackHook()),u.setTimeout(Vt))}}return p.Deferred(function(he){f[0][3].add(re(0,he,F(q)?q:kt,he.notifyWith)),f[1][3].add(re(0,he,F(T)?T:kt)),f[2][3].add(re(0,he,F(A)?A:nt))}).promise()},promise:function(T){return T!=null?p.extend(T,y):y}},C={};return p.each(f,function(T,A){var q=A[2],X=A[5];y[A[1]]=q.add,X&&q.add(function(){g=X},f[3-T][2].disable,f[3-T][3].disable,f[0][2].lock,f[0][3].lock),q.add(A[3].fire),C[A[0]]=function(){return C[A[0]+"With"](this===C?void 0:this,arguments),this},C[A[0]+"With"]=q.fireWith}),y.promise(C),s&&s.call(C,C),C},when:function(s){var f=arguments.length,g=f,y=Array(g),C=w.call(arguments),T=p.Deferred(),A=function(q){return function(X){y[q]=this,C[q]=arguments.length>1?w.call(arguments):X,--f||T.resolveWith(y,C)}};if(f<=1&&(Pt(s,T.done(A(g)).resolve,T.reject,!f),T.state()==="pending"||F(C[g]&&C[g].then)))return T.then();for(;g--;)Pt(C[g],A(g),T.reject);return T.promise()}});var Be=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;p.Deferred.exceptionHook=function(s,f){u.console&&u.console.warn&&s&&Be.test(s.name)&&u.console.warn("jQuery.Deferred exception: "+s.message,s.stack,f)},p.readyException=function(s){u.setTimeout(function(){throw s})};var J=p.Deferred();function Se(){N.removeEventListener("DOMContentLoaded",Se),u.removeEventListener("load",Se),p.ready()}p.fn.ready=function(s){return J.then(s).catch(function(f){p.readyException(f)}),this},p.extend({isReady:!1,readyWait:1,ready:function(s){(s===!0?--p.readyWait:p.isReady)||(p.isReady=!0,s!==!0&&--p.readyWait>0||J.resolveWith(N,[p]))}}),p.ready.then=J.then,N.readyState==="complete"||N.readyState!=="loading"&&!N.documentElement.doScroll?u.setTimeout(p.ready):(N.addEventListener("DOMContentLoaded",Se),u.addEventListener("load",Se));var xe=function(s,f,g,y,C,T,A){var q=0,X=s.length,re=g==null;if(ce(g)==="object")for(q in C=!0,g)xe(s,f,q,g[q],!0,T,A);else if(y!==void 0&&(C=!0,F(y)||(A=!0),re&&(A?(f.call(s,y),f=null):(re=f,f=function(he,ke,oe){return re.call(p(he),oe)})),f))for(;q<X;q++)f(s[q],g,A?y:y.call(s[q],q,f(s[q],g)));return C?s:re?f.call(s):X?f(s[0],g):T},De=/^-ms-/,Re=/-([a-z])/g;function Te(s,f){return f.toUpperCase()}function ot(s){return s.replace(De,"ms-").replace(Re,Te)}var et=function(s){return s.nodeType===1||s.nodeType===9||!+s.nodeType};function ze(){this.expando=p.expando+ze.uid++}ze.uid=1,ze.prototype={cache:function(s){var f=s[this.expando];return f||(f={},et(s)&&(s.nodeType?s[this.expando]=f:Object.defineProperty(s,this.expando,{value:f,configurable:!0}))),f},set:function(s,f,g){var y,C=this.cache(s);if(typeof f=="string")C[ot(f)]=g;else for(y in f)C[ot(y)]=f[y];return C},get:function(s,f){return f===void 0?this.cache(s):s[this.expando]&&s[this.expando][ot(f)]},access:function(s,f,g){return f===void 0||f&&typeof f=="string"&&g===void 0?this.get(s,f):(this.set(s,f,g),g!==void 0?g:f)},remove:function(s,f){var g,y=s[this.expando];if(y!==void 0){if(f!==void 0)for(g=(f=Array.isArray(f)?f.map(ot):(f=ot(f))in y?[f]:f.match(Ye)||[]).length;g--;)delete y[f[g]];(f===void 0||p.isEmptyObject(y))&&(s.nodeType?s[this.expando]=void 0:delete s[this.expando])}},hasData:function(s){var f=s[this.expando];return f!==void 0&&!p.isEmptyObject(f)}};var Pe=new ze,at=new ze,_e=/^(?:\{[\w\W]*\}|\[[\w\W]*\])$/,Fe=/[A-Z]/g;function Ue(s,f,g){var y;if(g===void 0&&s.nodeType===1)if(y="data-"+f.replace(Fe,"-$&").toLowerCase(),typeof(g=s.getAttribute(y))=="string"){try{g=(function(C){return C==="true"||C!=="false"&&(C==="null"?null:C===+C+""?+C:_e.test(C)?JSON.parse(C):C)})(g)}catch{}at.set(s,f,g)}else g=void 0;return g}p.extend({hasData:function(s){return at.hasData(s)||Pe.hasData(s)},data:function(s,f,g){return at.access(s,f,g)},removeData:function(s,f){at.remove(s,f)},_data:function(s,f,g){return Pe.access(s,f,g)},_removeData:function(s,f){Pe.remove(s,f)}}),p.fn.extend({data:function(s,f){var g,y,C,T=this[0],A=T&&T.attributes;if(s===void 0){if(this.length&&(C=at.get(T),T.nodeType===1&&!Pe.get(T,"hasDataAttrs"))){for(g=A.length;g--;)A[g]&&(y=A[g].name).indexOf("data-")===0&&(y=ot(y.slice(5)),Ue(T,y,C[y]));Pe.set(T,"hasDataAttrs",!0)}return C}return typeof s=="object"?this.each(function(){at.set(this,s)}):xe(this,function(q){var X;if(T&&q===void 0)return(X=at.get(T,s))!==void 0||(X=Ue(T,s))!==void 0?X:void 0;this.each(function(){at.set(this,s,q)})},null,f,arguments.length>1,null,!0)},removeData:function(s){return this.each(function(){at.remove(this,s)})}}),p.extend({queue:function(s,f,g){var y;if(s)return f=(f||"fx")+"queue",y=Pe.get(s,f),g&&(!y||Array.isArray(g)?y=Pe.access(s,f,p.makeArray(g)):y.push(g)),y||[]},dequeue:function(s,f){f=f||"fx";var g=p.queue(s,f),y=g.length,C=g.shift(),T=p._queueHooks(s,f);C==="inprogress"&&(C=g.shift(),y--),C&&(f==="fx"&&g.unshift("inprogress"),delete T.stop,C.call(s,function(){p.dequeue(s,f)},T)),!y&&T&&T.empty.fire()},_queueHooks:function(s,f){var g=f+"queueHooks";return Pe.get(s,g)||Pe.access(s,g,{empty:p.Callbacks("once memory").add(function(){Pe.remove(s,[f+"queue",g])})})}}),p.fn.extend({queue:function(s,f){var g=2;return typeof s!="string"&&(f=s,s="fx",g--),arguments.length<g?p.queue(this[0],s):f===void 0?this:this.each(function(){var y=p.queue(this,s,f);p._queueHooks(this,s),s==="fx"&&y[0]!=="inprogress"&&p.dequeue(this,s)})},dequeue:function(s){return this.each(function(){p.dequeue(this,s)})},clearQueue:function(s){return this.queue(s||"fx",[])},promise:function(s,f){var g,y=1,C=p.Deferred(),T=this,A=this.length,q=function(){--y||C.resolveWith(T,[T])};for(typeof s!="string"&&(f=s,s=void 0),s=s||"fx";A--;)(g=Pe.get(T[A],s+"queueHooks"))&&g.empty&&(y++,g.empty.add(q));return q(),C.promise(f)}});var Le=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,lt=new RegExp("^(?:([+-])=|)("+Le+")([a-z%]*)$","i"),ct=["Top","Right","Bottom","Left"],Bt=N.documentElement,Rt=function(s){return p.contains(s.ownerDocument,s)},fn={composed:!0};Bt.getRootNode&&(Rt=function(s){return p.contains(s.ownerDocument,s)||s.getRootNode(fn)===s.ownerDocument});var we=function(s,f){return(s=f||s).style.display==="none"||s.style.display===""&&Rt(s)&&p.css(s,"display")==="none"};function Ae(s,f,g,y){var C,T,A=20,q=y?function(){return y.cur()}:function(){return p.css(s,f,"")},X=q(),re=g&&g[3]||(p.cssNumber[f]?"":"px"),he=s.nodeType&&(p.cssNumber[f]||re!=="px"&&+X)&&lt.exec(p.css(s,f));if(he&&he[3]!==re){for(X/=2,re=re||he[3],he=+X||1;A--;)p.style(s,f,he+re),(1-T)*(1-(T=q()/X||.5))<=0&&(A=0),he/=T;he*=2,p.style(s,f,he+re),g=g||[]}return g&&(he=+he||+X||0,C=g[1]?he+(g[1]+1)*g[2]:+g[2],y&&(y.unit=re,y.start=he,y.end=C)),C}var Ne={};function be(s){var f,g=s.ownerDocument,y=s.nodeName,C=Ne[y];return C||(f=g.body.appendChild(g.createElement(y)),C=p.css(f,"display"),f.parentNode.removeChild(f),C==="none"&&(C="block"),Ne[y]=C,C)}function He(s,f){for(var g,y,C=[],T=0,A=s.length;T<A;T++)(y=s[T]).style&&(g=y.style.display,f?(g==="none"&&(C[T]=Pe.get(y,"display")||null,C[T]||(y.style.display="")),y.style.display===""&&we(y)&&(C[T]=be(y))):g!=="none"&&(C[T]="none",Pe.set(y,"display",g)));for(T=0;T<A;T++)C[T]!=null&&(s[T].style.display=C[T]);return s}p.fn.extend({show:function(){return He(this,!0)},hide:function(){return He(this)},toggle:function(s){return typeof s=="boolean"?s?this.show():this.hide():this.each(function(){we(this)?p(this).show():p(this).hide()})}});var Je,Ke,dt=/^(?:checkbox|radio)$/i,Mt=/<([a-z][^\/\0>\x20\t\r\n\f]*)/i,sn=/^$|^module$|\/(?:java|ecma)script/i;Je=N.createDocumentFragment().appendChild(N.createElement("div")),(Ke=N.createElement("input")).setAttribute("type","radio"),Ke.setAttribute("checked","checked"),Ke.setAttribute("name","t"),Je.appendChild(Ke),K.checkClone=Je.cloneNode(!0).cloneNode(!0).lastChild.checked,Je.innerHTML="<textarea>x</textarea>",K.noCloneChecked=!!Je.cloneNode(!0).lastChild.defaultValue,Je.innerHTML="<option></option>",K.option=!!Je.lastChild;var Et={thead:[1,"<table>","</table>"],col:[2,"<table><colgroup>","</colgroup></table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:[0,"",""]};function $t(s,f){var g;return g=s.getElementsByTagName!==void 0?s.getElementsByTagName(f||"*"):s.querySelectorAll!==void 0?s.querySelectorAll(f||"*"):[],f===void 0||f&&Z(s,f)?p.merge([s],g):g}function An(s,f){for(var g=0,y=s.length;g<y;g++)Pe.set(s[g],"globalEval",!f||Pe.get(f[g],"globalEval"))}Et.tbody=Et.tfoot=Et.colgroup=Et.caption=Et.thead,Et.th=Et.td,K.option||(Et.optgroup=Et.option=[1,"<select multiple='multiple'>","</select>"]);var Mn=/<|&#?\w+;/;function Ro(s,f,g,y,C){for(var T,A,q,X,re,he,ke=f.createDocumentFragment(),oe=[],ue=0,Ge=s.length;ue<Ge;ue++)if((T=s[ue])||T===0)if(ce(T)==="object")p.merge(oe,T.nodeType?[T]:T);else if(Mn.test(T)){for(A=A||ke.appendChild(f.createElement("div")),q=(Mt.exec(T)||["",""])[1].toLowerCase(),X=Et[q]||Et._default,A.innerHTML=X[1]+p.htmlPrefilter(T)+X[2],he=X[0];he--;)A=A.lastChild;p.merge(oe,A.childNodes),(A=ke.firstChild).textContent=""}else oe.push(f.createTextNode(T));for(ke.textContent="",ue=0;T=oe[ue++];)if(y&&p.inArray(T,y)>-1)C&&C.push(T);else if(re=Rt(T),A=$t(ke.appendChild(T),"script"),re&&An(A),g)for(he=0;T=A[he++];)sn.test(T.type||"")&&g.push(T);return ke}var _r=/^([^.]*)(?:\.(.+)|)/;function Pr(){return!0}function bn(){return!1}function Kn(s,f){return s===(function(){try{return N.activeElement}catch{}})()==(f==="focus")}function Jn(s,f,g,y,C,T){var A,q;if(typeof f=="object"){for(q in typeof g!="string"&&(y=y||g,g=void 0),f)Jn(s,q,g,y,f[q],T);return s}if(y==null&&C==null?(C=g,y=g=void 0):C==null&&(typeof g=="string"?(C=y,y=void 0):(C=y,y=g,g=void 0)),C===!1)C=bn;else if(!C)return s;return T===1&&(A=C,C=function(X){return p().off(X),A.apply(this,arguments)},C.guid=A.guid||(A.guid=p.guid++)),s.each(function(){p.event.add(this,f,C,y,g)})}function Vr(s,f,g){g?(Pe.set(s,f,!1),p.event.add(s,f,{namespace:!1,handler:function(y){var C,T,A=Pe.get(this,f);if(1&y.isTrigger&&this[f]){if(A.length)(p.event.special[f]||{}).delegateType&&y.stopPropagation();else if(A=w.call(arguments),Pe.set(this,f,A),C=g(this,f),this[f](),A!==(T=Pe.get(this,f))||C?Pe.set(this,f,!1):T={},A!==T)return y.stopImmediatePropagation(),y.preventDefault(),T&&T.value}else A.length&&(Pe.set(this,f,{value:p.event.trigger(p.extend(A[0],p.Event.prototype),A.slice(1),this)}),y.stopImmediatePropagation())}})):Pe.get(s,f)===void 0&&p.event.add(s,f,Pr)}p.event={global:{},add:function(s,f,g,y,C){var T,A,q,X,re,he,ke,oe,ue,Ge,ut,Xe=Pe.get(s);if(et(s))for(g.handler&&(g=(T=g).handler,C=T.selector),C&&p.find.matchesSelector(Bt,C),g.guid||(g.guid=p.guid++),(X=Xe.events)||(X=Xe.events=Object.create(null)),(A=Xe.handle)||(A=Xe.handle=function(Vt){return p!==void 0&&p.event.triggered!==Vt.type?p.event.dispatch.apply(s,arguments):void 0}),re=(f=(f||"").match(Ye)||[""]).length;re--;)ue=ut=(q=_r.exec(f[re])||[])[1],Ge=(q[2]||"").split(".").sort(),ue&&(ke=p.event.special[ue]||{},ue=(C?ke.delegateType:ke.bindType)||ue,ke=p.event.special[ue]||{},he=p.extend({type:ue,origType:ut,data:y,handler:g,guid:g.guid,selector:C,needsContext:C&&p.expr.match.needsContext.test(C),namespace:Ge.join(".")},T),(oe=X[ue])||((oe=X[ue]=[]).delegateCount=0,ke.setup&&ke.setup.call(s,y,Ge,A)!==!1||s.addEventListener&&s.addEventListener(ue,A)),ke.add&&(ke.add.call(s,he),he.handler.guid||(he.handler.guid=g.guid)),C?oe.splice(oe.delegateCount++,0,he):oe.push(he),p.event.global[ue]=!0)},remove:function(s,f,g,y,C){var T,A,q,X,re,he,ke,oe,ue,Ge,ut,Xe=Pe.hasData(s)&&Pe.get(s);if(Xe&&(X=Xe.events)){for(re=(f=(f||"").match(Ye)||[""]).length;re--;)if(ue=ut=(q=_r.exec(f[re])||[])[1],Ge=(q[2]||"").split(".").sort(),ue){for(ke=p.event.special[ue]||{},oe=X[ue=(y?ke.delegateType:ke.bindType)||ue]||[],q=q[2]&&new RegExp("(^|\\.)"+Ge.join("\\.(?:.*\\.|)")+"(\\.|$)"),A=T=oe.length;T--;)he=oe[T],!C&&ut!==he.origType||g&&g.guid!==he.guid||q&&!q.test(he.namespace)||y&&y!==he.selector&&(y!=="**"||!he.selector)||(oe.splice(T,1),he.selector&&oe.delegateCount--,ke.remove&&ke.remove.call(s,he));A&&!oe.length&&(ke.teardown&&ke.teardown.call(s,Ge,Xe.handle)!==!1||p.removeEvent(s,ue,Xe.handle),delete X[ue])}else for(ue in X)p.event.remove(s,ue+f[re],g,y,!0);p.isEmptyObject(X)&&Pe.remove(s,"handle events")}},dispatch:function(s){var f,g,y,C,T,A,q=new Array(arguments.length),X=p.event.fix(s),re=(Pe.get(this,"events")||Object.create(null))[X.type]||[],he=p.event.special[X.type]||{};for(q[0]=X,f=1;f<arguments.length;f++)q[f]=arguments[f];if(X.delegateTarget=this,!he.preDispatch||he.preDispatch.call(this,X)!==!1){for(A=p.event.handlers.call(this,X,re),f=0;(C=A[f++])&&!X.isPropagationStopped();)for(X.currentTarget=C.elem,g=0;(T=C.handlers[g++])&&!X.isImmediatePropagationStopped();)X.rnamespace&&T.namespace!==!1&&!X.rnamespace.test(T.namespace)||(X.handleObj=T,X.data=T.data,(y=((p.event.special[T.origType]||{}).handle||T.handler).apply(C.elem,q))!==void 0&&(X.result=y)===!1&&(X.preventDefault(),X.stopPropagation()));return he.postDispatch&&he.postDispatch.call(this,X),X.result}},handlers:function(s,f){var g,y,C,T,A,q=[],X=f.delegateCount,re=s.target;if(X&&re.nodeType&&!(s.type==="click"&&s.button>=1)){for(;re!==this;re=re.parentNode||this)if(re.nodeType===1&&(s.type!=="click"||re.disabled!==!0)){for(T=[],A={},g=0;g<X;g++)A[C=(y=f[g]).selector+" "]===void 0&&(A[C]=y.needsContext?p(C,this).index(re)>-1:p.find(C,this,null,[re]).length),A[C]&&T.push(y);T.length&&q.push({elem:re,handlers:T})}}return re=this,X<f.length&&q.push({elem:re,handlers:f.slice(X)}),q},addProp:function(s,f){Object.defineProperty(p.Event.prototype,s,{enumerable:!0,configurable:!0,get:F(f)?function(){if(this.originalEvent)return f(this.originalEvent)}:function(){if(this.originalEvent)return this.originalEvent[s]},set:function(g){Object.defineProperty(this,s,{enumerable:!0,configurable:!0,writable:!0,value:g})}})},fix:function(s){return s[p.expando]?s:new p.Event(s)},special:{load:{noBubble:!0},click:{setup:function(s){var f=this||s;return dt.test(f.type)&&f.click&&Z(f,"input")&&Vr(f,"click",Pr),!1},trigger:function(s){var f=this||s;return dt.test(f.type)&&f.click&&Z(f,"input")&&Vr(f,"click"),!0},_default:function(s){var f=s.target;return dt.test(f.type)&&f.click&&Z(f,"input")&&Pe.get(f,"click")||Z(f,"a")}},beforeunload:{postDispatch:function(s){s.result!==void 0&&s.originalEvent&&(s.originalEvent.returnValue=s.result)}}}},p.removeEvent=function(s,f,g){s.removeEventListener&&s.removeEventListener(f,g)},p.Event=function(s,f){if(!(this instanceof p.Event))return new p.Event(s,f);s&&s.type?(this.originalEvent=s,this.type=s.type,this.isDefaultPrevented=s.defaultPrevented||s.defaultPrevented===void 0&&s.returnValue===!1?Pr:bn,this.target=s.target&&s.target.nodeType===3?s.target.parentNode:s.target,this.currentTarget=s.currentTarget,this.relatedTarget=s.relatedTarget):this.type=s,f&&p.extend(this,f),this.timeStamp=s&&s.timeStamp||Date.now(),this[p.expando]=!0},p.Event.prototype={constructor:p.Event,isDefaultPrevented:bn,isPropagationStopped:bn,isImmediatePropagationStopped:bn,isSimulated:!1,preventDefault:function(){var s=this.originalEvent;this.isDefaultPrevented=Pr,s&&!this.isSimulated&&s.preventDefault()},stopPropagation:function(){var s=this.originalEvent;this.isPropagationStopped=Pr,s&&!this.isSimulated&&s.stopPropagation()},stopImmediatePropagation:function(){var s=this.originalEvent;this.isImmediatePropagationStopped=Pr,s&&!this.isSimulated&&s.stopImmediatePropagation(),this.stopPropagation()}},p.each({altKey:!0,bubbles:!0,cancelable:!0,changedTouches:!0,ctrlKey:!0,detail:!0,eventPhase:!0,metaKey:!0,pageX:!0,pageY:!0,shiftKey:!0,view:!0,char:!0,code:!0,charCode:!0,key:!0,keyCode:!0,button:!0,buttons:!0,clientX:!0,clientY:!0,offsetX:!0,offsetY:!0,pointerId:!0,pointerType:!0,screenX:!0,screenY:!0,targetTouches:!0,toElement:!0,touches:!0,which:!0},p.event.addProp),p.each({focus:"focusin",blur:"focusout"},function(s,f){p.event.special[s]={setup:function(){return Vr(this,s,Kn),!1},trigger:function(){return Vr(this,s),!0},_default:function(g){return Pe.get(g.target,s)},delegateType:f}}),p.each({mouseenter:"mouseover",mouseleave:"mouseout",pointerenter:"pointerover",pointerleave:"pointerout"},function(s,f){p.event.special[s]={delegateType:f,bindType:f,handle:function(g){var y,C=g.relatedTarget,T=g.handleObj;return C&&(C===this||p.contains(this,C))||(g.type=T.origType,y=T.handler.apply(this,arguments),g.type=f),y}}}),p.fn.extend({on:function(s,f,g,y){return Jn(this,s,f,g,y)},one:function(s,f,g,y){return Jn(this,s,f,g,y,1)},off:function(s,f,g){var y,C;if(s&&s.preventDefault&&s.handleObj)return y=s.handleObj,p(s.delegateTarget).off(y.namespace?y.origType+"."+y.namespace:y.origType,y.selector,y.handler),this;if(typeof s=="object"){for(C in s)this.off(C,f,s[C]);return this}return f!==!1&&typeof f!="function"||(g=f,f=void 0),g===!1&&(g=bn),this.each(function(){p.event.remove(this,s,g,f)})}});var fs=/<script|<style|<link/i,Qn=/checked\s*(?:[^=]|=\s*.checked.)/i,pt=/^\s*<!\[CDATA\[|\]\]>\s*$/g;function Gr(s,f){return Z(s,"table")&&Z(f.nodeType!==11?f:f.firstChild,"tr")&&p(s).children("tbody")[0]||s}function Xr(s){return s.type=(s.getAttribute("type")!==null)+"/"+s.type,s}function ps(s){return(s.type||"").slice(0,5)==="true/"?s.type=s.type.slice(5):s.removeAttribute("type"),s}function $o(s,f){var g,y,C,T,A,q;if(f.nodeType===1){if(Pe.hasData(s)&&(q=Pe.get(s).events))for(C in Pe.remove(f,"handle events"),q)for(g=0,y=q[C].length;g<y;g++)p.event.add(f,C,q[C][g]);at.hasData(s)&&(T=at.access(s),A=p.extend({},T),at.set(f,A))}}function In(s,f){var g=f.nodeName.toLowerCase();g==="input"&&dt.test(s.type)?f.checked=s.checked:g!=="input"&&g!=="textarea"||(f.defaultValue=s.defaultValue)}function er(s,f,g,y){f=x(f);var C,T,A,q,X,re,he=0,ke=s.length,oe=ke-1,ue=f[0],Ge=F(ue);if(Ge||ke>1&&typeof ue=="string"&&!K.checkClone&&Qn.test(ue))return s.each(function(ut){var Xe=s.eq(ut);Ge&&(f[0]=ue.call(this,ut,Xe.html())),er(Xe,f,g,y)});if(ke&&(T=(C=Ro(f,s[0].ownerDocument,!1,s,y)).firstChild,C.childNodes.length===1&&(C=T),T||y)){for(q=(A=p.map($t(C,"script"),Xr)).length;he<ke;he++)X=C,he!==oe&&(X=p.clone(X,!0,!0),q&&p.merge(A,$t(X,"script"))),g.call(s[he],X,he);if(q)for(re=A[A.length-1].ownerDocument,p.map(A,ps),he=0;he<q;he++)X=A[he],sn.test(X.type||"")&&!Pe.access(X,"globalEval")&&p.contains(re,X)&&(X.src&&(X.type||"").toLowerCase()!=="module"?p._evalUrl&&!X.noModule&&p._evalUrl(X.src,{nonce:X.nonce||X.getAttribute("nonce")},re):G(X.textContent.replace(pt,""),X,re))}return s}function jo(s,f,g){for(var y,C=f?p.filter(f,s):s,T=0;(y=C[T])!=null;T++)g||y.nodeType!==1||p.cleanData($t(y)),y.parentNode&&(g&&Rt(y)&&An($t(y,"script")),y.parentNode.removeChild(y));return s}p.extend({htmlPrefilter:function(s){return s},clone:function(s,f,g){var y,C,T,A,q=s.cloneNode(!0),X=Rt(s);if(!(K.noCloneChecked||s.nodeType!==1&&s.nodeType!==11||p.isXMLDoc(s)))for(A=$t(q),y=0,C=(T=$t(s)).length;y<C;y++)In(T[y],A[y]);if(f)if(g)for(T=T||$t(s),A=A||$t(q),y=0,C=T.length;y<C;y++)$o(T[y],A[y]);else $o(s,q);return(A=$t(q,"script")).length>0&&An(A,!X&&$t(s,"script")),q},cleanData:function(s){for(var f,g,y,C=p.event.special,T=0;(g=s[T])!==void 0;T++)if(et(g)){if(f=g[Pe.expando]){if(f.events)for(y in f.events)C[y]?p.event.remove(g,y):p.removeEvent(g,y,f.handle);g[Pe.expando]=void 0}g[at.expando]&&(g[at.expando]=void 0)}}}),p.fn.extend({detach:function(s){return jo(this,s,!0)},remove:function(s){return jo(this,s)},text:function(s){return xe(this,function(f){return f===void 0?p.text(this):this.empty().each(function(){this.nodeType!==1&&this.nodeType!==11&&this.nodeType!==9||(this.textContent=f)})},null,s,arguments.length)},append:function(){return er(this,arguments,function(s){this.nodeType!==1&&this.nodeType!==11&&this.nodeType!==9||Gr(this,s).appendChild(s)})},prepend:function(){return er(this,arguments,function(s){if(this.nodeType===1||this.nodeType===11||this.nodeType===9){var f=Gr(this,s);f.insertBefore(s,f.firstChild)}})},before:function(){return er(this,arguments,function(s){this.parentNode&&this.parentNode.insertBefore(s,this)})},after:function(){return er(this,arguments,function(s){this.parentNode&&this.parentNode.insertBefore(s,this.nextSibling)})},empty:function(){for(var s,f=0;(s=this[f])!=null;f++)s.nodeType===1&&(p.cleanData($t(s,!1)),s.textContent="");return this},clone:function(s,f){return s=s!=null&&s,f=f??s,this.map(function(){return p.clone(this,s,f)})},html:function(s){return xe(this,function(f){var g=this[0]||{},y=0,C=this.length;if(f===void 0&&g.nodeType===1)return g.innerHTML;if(typeof f=="string"&&!fs.test(f)&&!Et[(Mt.exec(f)||["",""])[1].toLowerCase()]){f=p.htmlPrefilter(f);try{for(;y<C;y++)(g=this[y]||{}).nodeType===1&&(p.cleanData($t(g,!1)),g.innerHTML=f);g=0}catch{}}g&&this.empty().append(f)},null,s,arguments.length)},replaceWith:function(){var s=[];return er(this,arguments,function(f){var g=this.parentNode;p.inArray(this,s)<0&&(p.cleanData($t(this)),g&&g.replaceChild(f,this))},s)}}),p.each({appendTo:"append",prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"},function(s,f){p.fn[s]=function(g){for(var y,C=[],T=p(g),A=T.length-1,q=0;q<=A;q++)y=q===A?this:this.clone(!0),p(T[q])[f](y),P.apply(C,y.get());return this.pushStack(C)}});var Ui=new RegExp("^("+Le+")(?!px)[a-z%]+$","i"),Hi=/^--/,tr=function(s){var f=s.ownerDocument.defaultView;return f&&f.opener||(f=u),f.getComputedStyle(s)},qi=function(s,f,g){var y,C,T={};for(C in f)T[C]=s.style[C],s.style[C]=f[C];for(C in y=g.call(s),f)s.style[C]=T[C];return y},gs=new RegExp(ct.join("|"),"i"),Wi="[\\x20\\t\\r\\n\\f]",Bo=new RegExp("^"+Wi+"+|((?:^|[^\\\\])(?:\\\\.)*)"+Wi+"+$","g");function ar(s,f,g){var y,C,T,A,q=Hi.test(f),X=s.style;return(g=g||tr(s))&&(A=g.getPropertyValue(f)||g[f],q&&(A=A.replace(Bo,"$1")),A!==""||Rt(s)||(A=p.style(s,f)),!K.pixelBoxStyles()&&Ui.test(A)&&gs.test(f)&&(y=X.width,C=X.minWidth,T=X.maxWidth,X.minWidth=X.maxWidth=X.width=A,A=g.width,X.width=y,X.minWidth=C,X.maxWidth=T)),A!==void 0?A+"":A}function Vi(s,f){return{get:function(){if(!s())return(this.get=f).apply(this,arguments);delete this.get}}}(function(){function s(){if(re){X.style.cssText="position:absolute;left:-11111px;width:60px;margin-top:1px;padding:0;border:0",re.style.cssText="position:relative;display:block;box-sizing:border-box;overflow:scroll;margin:auto;border:1px;padding:1px;width:60%;top:1%",Bt.appendChild(X).appendChild(re);var he=u.getComputedStyle(re);g=he.top!=="1%",q=f(he.marginLeft)===12,re.style.right="60%",T=f(he.right)===36,y=f(he.width)===36,re.style.position="absolute",C=f(re.offsetWidth/3)===12,Bt.removeChild(X),re=null}}function f(he){return Math.round(parseFloat(he))}var g,y,C,T,A,q,X=N.createElement("div"),re=N.createElement("div");re.style&&(re.style.backgroundClip="content-box",re.cloneNode(!0).style.backgroundClip="",K.clearCloneStyle=re.style.backgroundClip==="content-box",p.extend(K,{boxSizingReliable:function(){return s(),y},pixelBoxStyles:function(){return s(),T},pixelPosition:function(){return s(),g},reliableMarginLeft:function(){return s(),q},scrollboxSize:function(){return s(),C},reliableTrDimensions:function(){var he,ke,oe,ue;return A==null&&(he=N.createElement("table"),ke=N.createElement("tr"),oe=N.createElement("div"),he.style.cssText="position:absolute;left:-11111px;border-collapse:separate",ke.style.cssText="border:1px solid",ke.style.height="1px",oe.style.height="9px",oe.style.display="block",Bt.appendChild(he).appendChild(ke).appendChild(oe),ue=u.getComputedStyle(ke),A=parseInt(ue.height,10)+parseInt(ue.borderTopWidth,10)+parseInt(ue.borderBottomWidth,10)===ke.offsetHeight,Bt.removeChild(he)),A}}))})();var vi=["Webkit","Moz","ms"],Gi=N.createElement("div").style,Do={};function Xi(s){return p.cssProps[s]||Do[s]||(s in Gi?s:Do[s]=(function(f){for(var g=f[0].toUpperCase()+f.slice(1),y=vi.length;y--;)if((f=vi[y]+g)in Gi)return f})(s)||s)}var bi=/^(none|table(?!-c[ea]).+)/,ms={position:"absolute",visibility:"hidden",display:"block"},Zr={letterSpacing:"0",fontWeight:"400"};function yi(s,f,g){var y=lt.exec(f);return y?Math.max(0,y[2]-(g||0))+(y[3]||"px"):f}function Zi(s,f,g,y,C,T){var A=f==="width"?1:0,q=0,X=0;if(g===(y?"border":"content"))return 0;for(;A<4;A+=2)g==="margin"&&(X+=p.css(s,g+ct[A],!0,C)),y?(g==="content"&&(X-=p.css(s,"padding"+ct[A],!0,C)),g!=="margin"&&(X-=p.css(s,"border"+ct[A]+"Width",!0,C))):(X+=p.css(s,"padding"+ct[A],!0,C),g!=="padding"?X+=p.css(s,"border"+ct[A]+"Width",!0,C):q+=p.css(s,"border"+ct[A]+"Width",!0,C));return!y&&T>=0&&(X+=Math.max(0,Math.ceil(s["offset"+f[0].toUpperCase()+f.slice(1)]-T-X-q-.5))||0),X}function No(s,f,g){var y=tr(s),C=(!K.boxSizingReliable()||g)&&p.css(s,"boxSizing",!1,y)==="border-box",T=C,A=ar(s,f,y),q="offset"+f[0].toUpperCase()+f.slice(1);if(Ui.test(A)){if(!g)return A;A="auto"}return(!K.boxSizingReliable()&&C||!K.reliableTrDimensions()&&Z(s,"tr")||A==="auto"||!parseFloat(A)&&p.css(s,"display",!1,y)==="inline")&&s.getClientRects().length&&(C=p.css(s,"boxSizing",!1,y)==="border-box",(T=q in s)&&(A=s[q])),(A=parseFloat(A)||0)+Zi(s,f,g||(C?"border":"content"),T,y,A)+"px"}function un(s,f,g,y,C){return new un.prototype.init(s,f,g,y,C)}p.extend({cssHooks:{opacity:{get:function(s,f){if(f){var g=ar(s,"opacity");return g===""?"1":g}}}},cssNumber:{animationIterationCount:!0,columnCount:!0,fillOpacity:!0,flexGrow:!0,flexShrink:!0,fontWeight:!0,gridArea:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnStart:!0,gridRow:!0,gridRowEnd:!0,gridRowStart:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0},cssProps:{},style:function(s,f,g,y){if(s&&s.nodeType!==3&&s.nodeType!==8&&s.style){var C,T,A,q=ot(f),X=Hi.test(f),re=s.style;if(X||(f=Xi(q)),A=p.cssHooks[f]||p.cssHooks[q],g===void 0)return A&&"get"in A&&(C=A.get(s,!1,y))!==void 0?C:re[f];(T=typeof g)=="string"&&(C=lt.exec(g))&&C[1]&&(g=Ae(s,f,C),T="number"),g!=null&&g==g&&(T!=="number"||X||(g+=C&&C[3]||(p.cssNumber[q]?"":"px")),K.clearCloneStyle||g!==""||f.indexOf("background")!==0||(re[f]="inherit"),A&&"set"in A&&(g=A.set(s,g,y))===void 0||(X?re.setProperty(f,g):re[f]=g))}},css:function(s,f,g,y){var C,T,A,q=ot(f);return Hi.test(f)||(f=Xi(q)),(A=p.cssHooks[f]||p.cssHooks[q])&&"get"in A&&(C=A.get(s,!0,g)),C===void 0&&(C=ar(s,f,y)),C==="normal"&&f in Zr&&(C=Zr[f]),g===""||g?(T=parseFloat(C),g===!0||isFinite(T)?T||0:C):C}}),p.each(["height","width"],function(s,f){p.cssHooks[f]={get:function(g,y,C){if(y)return!bi.test(p.css(g,"display"))||g.getClientRects().length&&g.getBoundingClientRect().width?No(g,f,C):qi(g,ms,function(){return No(g,f,C)})},set:function(g,y,C){var T,A=tr(g),q=!K.scrollboxSize()&&A.position==="absolute",X=(q||C)&&p.css(g,"boxSizing",!1,A)==="border-box",re=C?Zi(g,f,C,X,A):0;return X&&q&&(re-=Math.ceil(g["offset"+f[0].toUpperCase()+f.slice(1)]-parseFloat(A[f])-Zi(g,f,"border",!1,A)-.5)),re&&(T=lt.exec(y))&&(T[3]||"px")!=="px"&&(g.style[f]=y,y=p.css(g,f)),yi(0,y,re)}}}),p.cssHooks.marginLeft=Vi(K.reliableMarginLeft,function(s,f){if(f)return(parseFloat(ar(s,"marginLeft"))||s.getBoundingClientRect().left-qi(s,{marginLeft:0},function(){return s.getBoundingClientRect().left}))+"px"}),p.each({margin:"",padding:"",border:"Width"},function(s,f){p.cssHooks[s+f]={expand:function(g){for(var y=0,C={},T=typeof g=="string"?g.split(" "):[g];y<4;y++)C[s+ct[y]+f]=T[y]||T[y-2]||T[0];return C}},s!=="margin"&&(p.cssHooks[s+f].set=yi)}),p.fn.extend({css:function(s,f){return xe(this,function(g,y,C){var T,A,q={},X=0;if(Array.isArray(y)){for(T=tr(g),A=y.length;X<A;X++)q[y[X]]=p.css(g,y[X],!1,T);return q}return C!==void 0?p.style(g,y,C):p.css(g,y)},s,f,arguments.length>1)}}),p.Tween=un,un.prototype={constructor:un,init:function(s,f,g,y,C,T){this.elem=s,this.prop=g,this.easing=C||p.easing._default,this.options=f,this.start=this.now=this.cur(),this.end=y,this.unit=T||(p.cssNumber[g]?"":"px")},cur:function(){var s=un.propHooks[this.prop];return s&&s.get?s.get(this):un.propHooks._default.get(this)},run:function(s){var f,g=un.propHooks[this.prop];return this.options.duration?this.pos=f=p.easing[this.easing](s,this.options.duration*s,0,1,this.options.duration):this.pos=f=s,this.now=(this.end-this.start)*f+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),g&&g.set?g.set(this):un.propHooks._default.set(this),this}},un.prototype.init.prototype=un.prototype,un.propHooks={_default:{get:function(s){var f;return s.elem.nodeType!==1||s.elem[s.prop]!=null&&s.elem.style[s.prop]==null?s.elem[s.prop]:(f=p.css(s.elem,s.prop,""))&&f!=="auto"?f:0},set:function(s){p.fx.step[s.prop]?p.fx.step[s.prop](s):s.elem.nodeType!==1||!p.cssHooks[s.prop]&&s.elem.style[Xi(s.prop)]==null?s.elem[s.prop]=s.now:p.style(s.elem,s.prop,s.now+s.unit)}}},un.propHooks.scrollTop=un.propHooks.scrollLeft={set:function(s){s.elem.nodeType&&s.elem.parentNode&&(s.elem[s.prop]=s.now)}},p.easing={linear:function(s){return s},swing:function(s){return .5-Math.cos(s*Math.PI)/2},_default:"swing"},p.fx=un.prototype.init,p.fx.step={};var Er,qn,vs=/^(?:toggle|show|hide)$/,bs=/queueHooks$/;function wi(){qn&&(N.hidden===!1&&u.requestAnimationFrame?u.requestAnimationFrame(wi):u.setTimeout(wi,p.fx.interval),p.fx.tick())}function zo(){return u.setTimeout(function(){Er=void 0}),Er=Date.now()}function Tr(s,f){var g,y=0,C={height:s};for(f=f?1:0;y<4;y+=2-f)C["margin"+(g=ct[y])]=C["padding"+g]=s;return f&&(C.opacity=C.width=s),C}function Or(s,f,g){for(var y,C=(_n.tweeners[f]||[]).concat(_n.tweeners["*"]),T=0,A=C.length;T<A;T++)if(y=C[T].call(g,f,s))return y}function _n(s,f,g){var y,C,T=0,A=_n.prefilters.length,q=p.Deferred().always(function(){delete X.elem}),X=function(){if(C)return!1;for(var ke=Er||zo(),oe=Math.max(0,re.startTime+re.duration-ke),ue=1-(oe/re.duration||0),Ge=0,ut=re.tweens.length;Ge<ut;Ge++)re.tweens[Ge].run(ue);return q.notifyWith(s,[re,ue,oe]),ue<1&&ut?oe:(ut||q.notifyWith(s,[re,1,0]),q.resolveWith(s,[re]),!1)},re=q.promise({elem:s,props:p.extend({},f),opts:p.extend(!0,{specialEasing:{},easing:p.easing._default},g),originalProperties:f,originalOptions:g,startTime:Er||zo(),duration:g.duration,tweens:[],createTween:function(ke,oe){var ue=p.Tween(s,re.opts,ke,oe,re.opts.specialEasing[ke]||re.opts.easing);return re.tweens.push(ue),ue},stop:function(ke){var oe=0,ue=ke?re.tweens.length:0;if(C)return this;for(C=!0;oe<ue;oe++)re.tweens[oe].run(1);return ke?(q.notifyWith(s,[re,1,0]),q.resolveWith(s,[re,ke])):q.rejectWith(s,[re,ke]),this}}),he=re.props;for((function(ke,oe){var ue,Ge,ut,Xe,Vt;for(ue in ke)if(ut=oe[Ge=ot(ue)],Xe=ke[ue],Array.isArray(Xe)&&(ut=Xe[1],Xe=ke[ue]=Xe[0]),ue!==Ge&&(ke[Ge]=Xe,delete ke[ue]),(Vt=p.cssHooks[Ge])&&"expand"in Vt)for(ue in Xe=Vt.expand(Xe),delete ke[Ge],Xe)ue in ke||(ke[ue]=Xe[ue],oe[ue]=ut);else oe[Ge]=ut})(he,re.opts.specialEasing);T<A;T++)if(y=_n.prefilters[T].call(re,s,he,re.opts))return F(y.stop)&&(p._queueHooks(re.elem,re.opts.queue).stop=y.stop.bind(y)),y;return p.map(he,Or,re),F(re.opts.start)&&re.opts.start.call(s,re),re.progress(re.opts.progress).done(re.opts.done,re.opts.complete).fail(re.opts.fail).always(re.opts.always),p.fx.timer(p.extend(X,{elem:s,anim:re,queue:re.opts.queue})),re}p.Animation=p.extend(_n,{tweeners:{"*":[function(s,f){var g=this.createTween(s,f);return Ae(g.elem,s,lt.exec(f),g),g}]},tweener:function(s,f){F(s)?(f=s,s=["*"]):s=s.match(Ye);for(var g,y=0,C=s.length;y<C;y++)g=s[y],_n.tweeners[g]=_n.tweeners[g]||[],_n.tweeners[g].unshift(f)},prefilters:[function(s,f,g){var y,C,T,A,q,X,re,he,ke="width"in f||"height"in f,oe=this,ue={},Ge=s.style,ut=s.nodeType&&we(s),Xe=Pe.get(s,"fxshow");for(y in g.queue||((A=p._queueHooks(s,"fx")).unqueued==null&&(A.unqueued=0,q=A.empty.fire,A.empty.fire=function(){A.unqueued||q()}),A.unqueued++,oe.always(function(){oe.always(function(){A.unqueued--,p.queue(s,"fx").length||A.empty.fire()})})),f)if(C=f[y],vs.test(C)){if(delete f[y],T=T||C==="toggle",C===(ut?"hide":"show")){if(C!=="show"||!Xe||Xe[y]===void 0)continue;ut=!0}ue[y]=Xe&&Xe[y]||p.style(s,y)}if((X=!p.isEmptyObject(f))||!p.isEmptyObject(ue))for(y in ke&&s.nodeType===1&&(g.overflow=[Ge.overflow,Ge.overflowX,Ge.overflowY],(re=Xe&&Xe.display)==null&&(re=Pe.get(s,"display")),(he=p.css(s,"display"))==="none"&&(re?he=re:(He([s],!0),re=s.style.display||re,he=p.css(s,"display"),He([s]))),(he==="inline"||he==="inline-block"&&re!=null)&&p.css(s,"float")==="none"&&(X||(oe.done(function(){Ge.display=re}),re==null&&(he=Ge.display,re=he==="none"?"":he)),Ge.display="inline-block")),g.overflow&&(Ge.overflow="hidden",oe.always(function(){Ge.overflow=g.overflow[0],Ge.overflowX=g.overflow[1],Ge.overflowY=g.overflow[2]})),X=!1,ue)X||(Xe?"hidden"in Xe&&(ut=Xe.hidden):Xe=Pe.access(s,"fxshow",{display:re}),T&&(Xe.hidden=!ut),ut&&He([s],!0),oe.done(function(){for(y in ut||He([s]),Pe.remove(s,"fxshow"),ue)p.style(s,y,ue[y])})),X=Or(ut?Xe[y]:0,y,oe),y in Xe||(Xe[y]=X.start,ut&&(X.end=X.start,X.start=0))}],prefilter:function(s,f){f?_n.prefilters.unshift(s):_n.prefilters.push(s)}}),p.speed=function(s,f,g){var y=s&&typeof s=="object"?p.extend({},s):{complete:g||!g&&f||F(s)&&s,duration:s,easing:g&&f||f&&!F(f)&&f};return p.fx.off?y.duration=0:typeof y.duration!="number"&&(y.duration in p.fx.speeds?y.duration=p.fx.speeds[y.duration]:y.duration=p.fx.speeds._default),y.queue!=null&&y.queue!==!0||(y.queue="fx"),y.old=y.complete,y.complete=function(){F(y.old)&&y.old.call(this),y.queue&&p.dequeue(this,y.queue)},y},p.fn.extend({fadeTo:function(s,f,g,y){return this.filter(we).css("opacity",0).show().end().animate({opacity:f},s,g,y)},animate:function(s,f,g,y){var C=p.isEmptyObject(s),T=p.speed(f,g,y),A=function(){var q=_n(this,p.extend({},s),T);(C||Pe.get(this,"finish"))&&q.stop(!0)};return A.finish=A,C||T.queue===!1?this.each(A):this.queue(T.queue,A)},stop:function(s,f,g){var y=function(C){var T=C.stop;delete C.stop,T(g)};return typeof s!="string"&&(g=f,f=s,s=void 0),f&&this.queue(s||"fx",[]),this.each(function(){var C=!0,T=s!=null&&s+"queueHooks",A=p.timers,q=Pe.get(this);if(T)q[T]&&q[T].stop&&y(q[T]);else for(T in q)q[T]&&q[T].stop&&bs.test(T)&&y(q[T]);for(T=A.length;T--;)A[T].elem!==this||s!=null&&A[T].queue!==s||(A[T].anim.stop(g),C=!1,A.splice(T,1));!C&&g||p.dequeue(this,s)})},finish:function(s){return s!==!1&&(s=s||"fx"),this.each(function(){var f,g=Pe.get(this),y=g[s+"queue"],C=g[s+"queueHooks"],T=p.timers,A=y?y.length:0;for(g.finish=!0,p.queue(this,s,[]),C&&C.stop&&C.stop.call(this,!0),f=T.length;f--;)T[f].elem===this&&T[f].queue===s&&(T[f].anim.stop(!0),T.splice(f,1));for(f=0;f<A;f++)y[f]&&y[f].finish&&y[f].finish.call(this);delete g.finish})}}),p.each(["toggle","show","hide"],function(s,f){var g=p.fn[f];p.fn[f]=function(y,C,T){return y==null||typeof y=="boolean"?g.apply(this,arguments):this.animate(Tr(f,!0),y,C,T)}}),p.each({slideDown:Tr("show"),slideUp:Tr("hide"),slideToggle:Tr("toggle"),fadeIn:{opacity:"show"},fadeOut:{opacity:"hide"},fadeToggle:{opacity:"toggle"}},function(s,f){p.fn[s]=function(g,y,C){return this.animate(f,g,y,C)}}),p.timers=[],p.fx.tick=function(){var s,f=0,g=p.timers;for(Er=Date.now();f<g.length;f++)(s=g[f])()||g[f]!==s||g.splice(f--,1);g.length||p.fx.stop(),Er=void 0},p.fx.timer=function(s){p.timers.push(s),p.fx.start()},p.fx.interval=13,p.fx.start=function(){qn||(qn=!0,wi())},p.fx.stop=function(){qn=null},p.fx.speeds={slow:600,fast:200,_default:400},p.fn.delay=function(s,f){return s=p.fx&&p.fx.speeds[s]||s,f=f||"fx",this.queue(f,function(g,y){var C=u.setTimeout(g,s);y.stop=function(){u.clearTimeout(C)}})},(function(){var s=N.createElement("input"),f=N.createElement("select").appendChild(N.createElement("option"));s.type="checkbox",K.checkOn=s.value!=="",K.optSelected=f.selected,(s=N.createElement("input")).value="t",s.type="radio",K.radioValue=s.value==="t"})();var Fo,Nn=p.expr.attrHandle;p.fn.extend({attr:function(s,f){return xe(this,p.attr,s,f,arguments.length>1)},removeAttr:function(s){return this.each(function(){p.removeAttr(this,s)})}}),p.extend({attr:function(s,f,g){var y,C,T=s.nodeType;if(T!==3&&T!==8&&T!==2)return s.getAttribute===void 0?p.prop(s,f,g):(T===1&&p.isXMLDoc(s)||(C=p.attrHooks[f.toLowerCase()]||(p.expr.match.bool.test(f)?Fo:void 0)),g!==void 0?g===null?void p.removeAttr(s,f):C&&"set"in C&&(y=C.set(s,g,f))!==void 0?y:(s.setAttribute(f,g+""),g):C&&"get"in C&&(y=C.get(s,f))!==null?y:(y=p.find.attr(s,f))==null?void 0:y)},attrHooks:{type:{set:function(s,f){if(!K.radioValue&&f==="radio"&&Z(s,"input")){var g=s.value;return s.setAttribute("type",f),g&&(s.value=g),f}}}},removeAttr:function(s,f){var g,y=0,C=f&&f.match(Ye);if(C&&s.nodeType===1)for(;g=C[y++];)s.removeAttribute(g)}}),Fo={set:function(s,f,g){return f===!1?p.removeAttr(s,g):s.setAttribute(g,g),g}},p.each(p.expr.match.bool.source.match(/\w+/g),function(s,f){var g=Nn[f]||p.find.attr;Nn[f]=function(y,C,T){var A,q,X=C.toLowerCase();return T||(q=Nn[X],Nn[X]=A,A=g(y,C,T)!=null?X:null,Nn[X]=q),A}});var pr=/^(?:input|select|textarea|button)$/i,Uo=/^(?:a|area)$/i;function lr(s){return(s.match(Ye)||[]).join(" ")}function gr(s){return s.getAttribute&&s.getAttribute("class")||""}function Wn(s){return Array.isArray(s)?s:typeof s=="string"&&s.match(Ye)||[]}p.fn.extend({prop:function(s,f){return xe(this,p.prop,s,f,arguments.length>1)},removeProp:function(s){return this.each(function(){delete this[p.propFix[s]||s]})}}),p.extend({prop:function(s,f,g){var y,C,T=s.nodeType;if(T!==3&&T!==8&&T!==2)return T===1&&p.isXMLDoc(s)||(f=p.propFix[f]||f,C=p.propHooks[f]),g!==void 0?C&&"set"in C&&(y=C.set(s,g,f))!==void 0?y:s[f]=g:C&&"get"in C&&(y=C.get(s,f))!==null?y:s[f]},propHooks:{tabIndex:{get:function(s){var f=p.find.attr(s,"tabindex");return f?parseInt(f,10):pr.test(s.nodeName)||Uo.test(s.nodeName)&&s.href?0:-1}}},propFix:{for:"htmlFor",class:"className"}}),K.optSelected||(p.propHooks.selected={get:function(s){var f=s.parentNode;return f&&f.parentNode&&f.parentNode.selectedIndex,null},set:function(s){var f=s.parentNode;f&&(f.selectedIndex,f.parentNode&&f.parentNode.selectedIndex)}}),p.each(["tabIndex","readOnly","maxLength","cellSpacing","cellPadding","rowSpan","colSpan","useMap","frameBorder","contentEditable"],function(){p.propFix[this.toLowerCase()]=this}),p.fn.extend({addClass:function(s){var f,g,y,C,T,A;return F(s)?this.each(function(q){p(this).addClass(s.call(this,q,gr(this)))}):(f=Wn(s)).length?this.each(function(){if(y=gr(this),g=this.nodeType===1&&" "+lr(y)+" "){for(T=0;T<f.length;T++)C=f[T],g.indexOf(" "+C+" ")<0&&(g+=C+" ");A=lr(g),y!==A&&this.setAttribute("class",A)}}):this},removeClass:function(s){var f,g,y,C,T,A;return F(s)?this.each(function(q){p(this).removeClass(s.call(this,q,gr(this)))}):arguments.length?(f=Wn(s)).length?this.each(function(){if(y=gr(this),g=this.nodeType===1&&" "+lr(y)+" "){for(T=0;T<f.length;T++)for(C=f[T];g.indexOf(" "+C+" ")>-1;)g=g.replace(" "+C+" "," ");A=lr(g),y!==A&&this.setAttribute("class",A)}}):this:this.attr("class","")},toggleClass:function(s,f){var g,y,C,T,A=typeof s,q=A==="string"||Array.isArray(s);return F(s)?this.each(function(X){p(this).toggleClass(s.call(this,X,gr(this),f),f)}):typeof f=="boolean"&&q?f?this.addClass(s):this.removeClass(s):(g=Wn(s),this.each(function(){if(q)for(T=p(this),C=0;C<g.length;C++)y=g[C],T.hasClass(y)?T.removeClass(y):T.addClass(y);else s!==void 0&&A!=="boolean"||((y=gr(this))&&Pe.set(this,"__className__",y),this.setAttribute&&this.setAttribute("class",y||s===!1?"":Pe.get(this,"__className__")||""))}))},hasClass:function(s){var f,g,y=0;for(f=" "+s+" ";g=this[y++];)if(g.nodeType===1&&(" "+lr(gr(g))+" ").indexOf(f)>-1)return!0;return!1}});var ys=/\r/g;p.fn.extend({val:function(s){var f,g,y,C=this[0];return arguments.length?(y=F(s),this.each(function(T){var A;this.nodeType===1&&((A=y?s.call(this,T,p(this).val()):s)==null?A="":typeof A=="number"?A+="":Array.isArray(A)&&(A=p.map(A,function(q){return q==null?"":q+""})),(f=p.valHooks[this.type]||p.valHooks[this.nodeName.toLowerCase()])&&"set"in f&&f.set(this,A,"value")!==void 0||(this.value=A))})):C?(f=p.valHooks[C.type]||p.valHooks[C.nodeName.toLowerCase()])&&"get"in f&&(g=f.get(C,"value"))!==void 0?g:typeof(g=C.value)=="string"?g.replace(ys,""):g??"":void 0}}),p.extend({valHooks:{option:{get:function(s){var f=p.find.attr(s,"value");return f??lr(p.text(s))}},select:{get:function(s){var f,g,y,C=s.options,T=s.selectedIndex,A=s.type==="select-one",q=A?null:[],X=A?T+1:C.length;for(y=T<0?X:A?T:0;y<X;y++)if(((g=C[y]).selected||y===T)&&!g.disabled&&(!g.parentNode.disabled||!Z(g.parentNode,"optgroup"))){if(f=p(g).val(),A)return f;q.push(f)}return q},set:function(s,f){for(var g,y,C=s.options,T=p.makeArray(f),A=C.length;A--;)((y=C[A]).selected=p.inArray(p.valHooks.option.get(y),T)>-1)&&(g=!0);return g||(s.selectedIndex=-1),T}}}}),p.each(["radio","checkbox"],function(){p.valHooks[this]={set:function(s,f){if(Array.isArray(f))return s.checked=p.inArray(p(s).val(),f)>-1}},K.checkOn||(p.valHooks[this].get=function(s){return s.getAttribute("value")===null?"on":s.value})}),K.focusin="onfocusin"in u;var Yr=/^(?:focusinfocus|focusoutblur)$/,Yi=function(s){s.stopPropagation()};p.extend(p.event,{trigger:function(s,f,g,y){var C,T,A,q,X,re,he,ke,oe=[g||N],ue=B.call(s,"type")?s.type:s,Ge=B.call(s,"namespace")?s.namespace.split("."):[];if(T=ke=A=g=g||N,g.nodeType!==3&&g.nodeType!==8&&!Yr.test(ue+p.event.triggered)&&(ue.indexOf(".")>-1&&(Ge=ue.split("."),ue=Ge.shift(),Ge.sort()),X=ue.indexOf(":")<0&&"on"+ue,(s=s[p.expando]?s:new p.Event(ue,typeof s=="object"&&s)).isTrigger=y?2:3,s.namespace=Ge.join("."),s.rnamespace=s.namespace?new RegExp("(^|\\.)"+Ge.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,s.result=void 0,s.target||(s.target=g),f=f==null?[s]:p.makeArray(f,[s]),he=p.event.special[ue]||{},y||!he.trigger||he.trigger.apply(g,f)!==!1)){if(!y&&!he.noBubble&&!$(g)){for(q=he.delegateType||ue,Yr.test(q+ue)||(T=T.parentNode);T;T=T.parentNode)oe.push(T),A=T;A===(g.ownerDocument||N)&&oe.push(A.defaultView||A.parentWindow||u)}for(C=0;(T=oe[C++])&&!s.isPropagationStopped();)ke=T,s.type=C>1?q:he.bindType||ue,(re=(Pe.get(T,"events")||Object.create(null))[s.type]&&Pe.get(T,"handle"))&&re.apply(T,f),(re=X&&T[X])&&re.apply&&et(T)&&(s.result=re.apply(T,f),s.result===!1&&s.preventDefault());return s.type=ue,y||s.isDefaultPrevented()||he._default&&he._default.apply(oe.pop(),f)!==!1||!et(g)||X&&F(g[ue])&&!$(g)&&((A=g[X])&&(g[X]=null),p.event.triggered=ue,s.isPropagationStopped()&&ke.addEventListener(ue,Yi),g[ue](),s.isPropagationStopped()&&ke.removeEventListener(ue,Yi),p.event.triggered=void 0,A&&(g[X]=A)),s.result}},simulate:function(s,f,g){var y=p.extend(new p.Event,g,{type:s,isSimulated:!0});p.event.trigger(y,null,f)}}),p.fn.extend({trigger:function(s,f){return this.each(function(){p.event.trigger(s,f,this)})},triggerHandler:function(s,f){var g=this[0];if(g)return p.event.trigger(s,f,g,!0)}}),K.focusin||p.each({focus:"focusin",blur:"focusout"},function(s,f){var g=function(y){p.event.simulate(f,y.target,p.event.fix(y))};p.event.special[f]={setup:function(){var y=this.ownerDocument||this.document||this,C=Pe.access(y,f);C||y.addEventListener(s,g,!0),Pe.access(y,f,(C||0)+1)},teardown:function(){var y=this.ownerDocument||this.document||this,C=Pe.access(y,f)-1;C?Pe.access(y,f,C):(y.removeEventListener(s,g,!0),Pe.remove(y,f))}}});var tn=u.location,Kr={guid:Date.now()},Ki=/\?/;p.parseXML=function(s){var f,g;if(!s||typeof s!="string")return null;try{f=new u.DOMParser().parseFromString(s,"text/xml")}catch{}return g=f&&f.getElementsByTagName("parsererror")[0],f&&!g||p.error("Invalid XML: "+(g?p.map(g.childNodes,function(y){return y.textContent}).join(`
`):s)),f};var ws=/\[\]$/,Ar=/\r?\n/g,Jr=/^(?:submit|button|image|reset|file)$/i,Ji=/^(?:input|select|textarea|keygen)/i;function Qi(s,f,g,y){var C;if(Array.isArray(f))p.each(f,function(T,A){g||ws.test(s)?y(s,A):Qi(s+"["+(typeof A=="object"&&A!=null?T:"")+"]",A,g,y)});else if(g||ce(f)!=="object")y(s,f);else for(C in f)Qi(s+"["+C+"]",f[C],g,y)}p.param=function(s,f){var g,y=[],C=function(T,A){var q=F(A)?A():A;y[y.length]=encodeURIComponent(T)+"="+encodeURIComponent(q??"")};if(s==null)return"";if(Array.isArray(s)||s.jquery&&!p.isPlainObject(s))p.each(s,function(){C(this.name,this.value)});else for(g in s)Qi(g,s[g],f,C);return y.join("&")},p.fn.extend({serialize:function(){return p.param(this.serializeArray())},serializeArray:function(){return this.map(function(){var s=p.prop(this,"elements");return s?p.makeArray(s):this}).filter(function(){var s=this.type;return this.name&&!p(this).is(":disabled")&&Ji.test(this.nodeName)&&!Jr.test(s)&&(this.checked||!dt.test(s))}).map(function(s,f){var g=p(this).val();return g==null?null:Array.isArray(g)?p.map(g,function(y){return{name:f.name,value:y.replace(Ar,`\r
`)}}):{name:f.name,value:g.replace(Ar,`\r
`)}}).get()}});var eo=/%20/g,ks=/#.*$/,zt=/([?&])_=[^&]*/,ki=/^(.*?):[ \t]*([^\r\n]*)$/gm,Ht=/^(?:GET|HEAD)$/,Ho=/^\/\//,Mr={},to={},Ir="*/".concat("*"),no=N.createElement("a");function Qr(s){return function(f,g){typeof f!="string"&&(g=f,f="*");var y,C=0,T=f.toLowerCase().match(Ye)||[];if(F(g))for(;y=T[C++];)y[0]==="+"?(y=y.slice(1)||"*",(s[y]=s[y]||[]).unshift(g)):(s[y]=s[y]||[]).push(g)}}function ei(s,f,g,y){var C={},T=s===to;function A(q){var X;return C[q]=!0,p.each(s[q]||[],function(re,he){var ke=he(f,g,y);return typeof ke!="string"||T||C[ke]?T?!(X=ke):void 0:(f.dataTypes.unshift(ke),A(ke),!1)}),X}return A(f.dataTypes[0])||!C["*"]&&A("*")}function yn(s,f){var g,y,C=p.ajaxSettings.flatOptions||{};for(g in f)f[g]!==void 0&&((C[g]?s:y||(y={}))[g]=f[g]);return y&&p.extend(!0,s,y),s}no.href=tn.href,p.extend({active:0,lastModified:{},etag:{},ajaxSettings:{url:tn.href,type:"GET",isLocal:/^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(tn.protocol),global:!0,processData:!0,async:!0,contentType:"application/x-www-form-urlencoded; charset=UTF-8",accepts:{"*":Ir,text:"text/plain",html:"text/html",xml:"application/xml, text/xml",json:"application/json, text/javascript"},contents:{xml:/\bxml\b/,html:/\bhtml/,json:/\bjson\b/},responseFields:{xml:"responseXML",text:"responseText",json:"responseJSON"},converters:{"* text":String,"text html":!0,"text json":JSON.parse,"text xml":p.parseXML},flatOptions:{url:!0,context:!0}},ajaxSetup:function(s,f){return f?yn(yn(s,p.ajaxSettings),f):yn(p.ajaxSettings,s)},ajaxPrefilter:Qr(Mr),ajaxTransport:Qr(to),ajax:function(s,f){typeof s=="object"&&(f=s,s=void 0),f=f||{};var g,y,C,T,A,q,X,re,he,ke,oe=p.ajaxSetup({},f),ue=oe.context||oe,Ge=oe.context&&(ue.nodeType||ue.jquery)?p(ue):p.event,ut=p.Deferred(),Xe=p.Callbacks("once memory"),Vt=oe.statusCode||{},ln={},pn={},Lt="canceled",ht={readyState:0,getResponseHeader:function(xt){var Yt;if(X){if(!T)for(T={};Yt=ki.exec(C);)T[Yt[1].toLowerCase()+" "]=(T[Yt[1].toLowerCase()+" "]||[]).concat(Yt[2]);Yt=T[xt.toLowerCase()+" "]}return Yt==null?null:Yt.join(", ")},getAllResponseHeaders:function(){return X?C:null},setRequestHeader:function(xt,Yt){return X==null&&(xt=pn[xt.toLowerCase()]=pn[xt.toLowerCase()]||xt,ln[xt]=Yt),this},overrideMimeType:function(xt){return X==null&&(oe.mimeType=xt),this},statusCode:function(xt){var Yt;if(xt)if(X)ht.always(xt[ht.status]);else for(Yt in xt)Vt[Yt]=[Vt[Yt],xt[Yt]];return this},abort:function(xt){var Yt=xt||Lt;return g&&g.abort(Yt),Pn(0,Yt),this}};if(ut.promise(ht),oe.url=((s||oe.url||tn.href)+"").replace(Ho,tn.protocol+"//"),oe.type=f.method||f.type||oe.method||oe.type,oe.dataTypes=(oe.dataType||"*").toLowerCase().match(Ye)||[""],oe.crossDomain==null){q=N.createElement("a");try{q.href=oe.url,q.href=q.href,oe.crossDomain=no.protocol+"//"+no.host!=q.protocol+"//"+q.host}catch{oe.crossDomain=!0}}if(oe.data&&oe.processData&&typeof oe.data!="string"&&(oe.data=p.param(oe.data,oe.traditional)),ei(Mr,oe,f,ht),X)return ht;for(he in(re=p.event&&oe.global)&&p.active++===0&&p.event.trigger("ajaxStart"),oe.type=oe.type.toUpperCase(),oe.hasContent=!Ht.test(oe.type),y=oe.url.replace(ks,""),oe.hasContent?oe.data&&oe.processData&&(oe.contentType||"").indexOf("application/x-www-form-urlencoded")===0&&(oe.data=oe.data.replace(eo,"+")):(ke=oe.url.slice(y.length),oe.data&&(oe.processData||typeof oe.data=="string")&&(y+=(Ki.test(y)?"&":"?")+oe.data,delete oe.data),oe.cache===!1&&(y=y.replace(zt,"$1"),ke=(Ki.test(y)?"&":"?")+"_="+Kr.guid+++ke),oe.url=y+ke),oe.ifModified&&(p.lastModified[y]&&ht.setRequestHeader("If-Modified-Since",p.lastModified[y]),p.etag[y]&&ht.setRequestHeader("If-None-Match",p.etag[y])),(oe.data&&oe.hasContent&&oe.contentType!==!1||f.contentType)&&ht.setRequestHeader("Content-Type",oe.contentType),ht.setRequestHeader("Accept",oe.dataTypes[0]&&oe.accepts[oe.dataTypes[0]]?oe.accepts[oe.dataTypes[0]]+(oe.dataTypes[0]!=="*"?", "+Ir+"; q=0.01":""):oe.accepts["*"]),oe.headers)ht.setRequestHeader(he,oe.headers[he]);if(oe.beforeSend&&(oe.beforeSend.call(ue,ht,oe)===!1||X))return ht.abort();if(Lt="abort",Xe.add(oe.complete),ht.done(oe.success),ht.fail(oe.error),g=ei(to,oe,f,ht)){if(ht.readyState=1,re&&Ge.trigger("ajaxSend",[ht,oe]),X)return ht;oe.async&&oe.timeout>0&&(A=u.setTimeout(function(){ht.abort("timeout")},oe.timeout));try{X=!1,g.send(ln,Pn)}catch(xt){if(X)throw xt;Pn(-1,xt)}}else Pn(-1,"No Transport");function Pn(xt,Yt,cr,xi){var kn,mr,nr,En,dr,Tn=Yt;X||(X=!0,A&&u.clearTimeout(A),g=void 0,C=xi||"",ht.readyState=xt>0?4:0,kn=xt>=200&&xt<300||xt===304,cr&&(En=(function(Gt,Ln,gn){for(var Vn,gt,Ot,an,Rn=Gt.contents,Kt=Gt.dataTypes;Kt[0]==="*";)Kt.shift(),Vn===void 0&&(Vn=Gt.mimeType||Ln.getResponseHeader("Content-Type"));if(Vn){for(gt in Rn)if(Rn[gt]&&Rn[gt].test(Vn)){Kt.unshift(gt);break}}if(Kt[0]in gn)Ot=Kt[0];else{for(gt in gn){if(!Kt[0]||Gt.converters[gt+" "+Kt[0]]){Ot=gt;break}an||(an=gt)}Ot=Ot||an}if(Ot)return Ot!==Kt[0]&&Kt.unshift(Ot),gn[Ot]})(oe,ht,cr)),!kn&&p.inArray("script",oe.dataTypes)>-1&&p.inArray("json",oe.dataTypes)<0&&(oe.converters["text script"]=function(){}),En=(function(Gt,Ln,gn,Vn){var gt,Ot,an,Rn,Kt,xn={},vr=Gt.dataTypes.slice();if(vr[1])for(an in Gt.converters)xn[an.toLowerCase()]=Gt.converters[an];for(Ot=vr.shift();Ot;)if(Gt.responseFields[Ot]&&(gn[Gt.responseFields[Ot]]=Ln),!Kt&&Vn&&Gt.dataFilter&&(Ln=Gt.dataFilter(Ln,Gt.dataType)),Kt=Ot,Ot=vr.shift()){if(Ot==="*")Ot=Kt;else if(Kt!=="*"&&Kt!==Ot){if(!(an=xn[Kt+" "+Ot]||xn["* "+Ot])){for(gt in xn)if((Rn=gt.split(" "))[1]===Ot&&(an=xn[Kt+" "+Rn[0]]||xn["* "+Rn[0]])){an===!0?an=xn[gt]:xn[gt]!==!0&&(Ot=Rn[0],vr.unshift(Rn[1]));break}}if(an!==!0)if(an&&Gt.throws)Ln=an(Ln);else try{Ln=an(Ln)}catch(ti){return{state:"parsererror",error:an?ti:"No conversion from "+Kt+" to "+Ot}}}}return{state:"success",data:Ln}})(oe,En,ht,kn),kn?(oe.ifModified&&((dr=ht.getResponseHeader("Last-Modified"))&&(p.lastModified[y]=dr),(dr=ht.getResponseHeader("etag"))&&(p.etag[y]=dr)),xt===204||oe.type==="HEAD"?Tn="nocontent":xt===304?Tn="notmodified":(Tn=En.state,mr=En.data,kn=!(nr=En.error))):(nr=Tn,!xt&&Tn||(Tn="error",xt<0&&(xt=0))),ht.status=xt,ht.statusText=(Yt||Tn)+"",kn?ut.resolveWith(ue,[mr,Tn,ht]):ut.rejectWith(ue,[ht,Tn,nr]),ht.statusCode(Vt),Vt=void 0,re&&Ge.trigger(kn?"ajaxSuccess":"ajaxError",[ht,oe,kn?mr:nr]),Xe.fireWith(ue,[ht,Tn]),re&&(Ge.trigger("ajaxComplete",[ht,oe]),--p.active||p.event.trigger("ajaxStop")))}return ht},getJSON:function(s,f,g){return p.get(s,f,g,"json")},getScript:function(s,f){return p.get(s,void 0,f,"script")}}),p.each(["get","post"],function(s,f){p[f]=function(g,y,C,T){return F(y)&&(T=T||C,C=y,y=void 0),p.ajax(p.extend({url:g,type:f,dataType:T,data:y,success:C},p.isPlainObject(g)&&g))}}),p.ajaxPrefilter(function(s){var f;for(f in s.headers)f.toLowerCase()==="content-type"&&(s.contentType=s.headers[f]||"")}),p._evalUrl=function(s,f,g){return p.ajax({url:s,type:"GET",dataType:"script",cache:!0,async:!1,global:!1,converters:{"text script":function(){}},dataFilter:function(y){p.globalEval(y,f,g)}})},p.fn.extend({wrapAll:function(s){var f;return this[0]&&(F(s)&&(s=s.call(this[0])),f=p(s,this[0].ownerDocument).eq(0).clone(!0),this[0].parentNode&&f.insertBefore(this[0]),f.map(function(){for(var g=this;g.firstElementChild;)g=g.firstElementChild;return g}).append(this)),this},wrapInner:function(s){return F(s)?this.each(function(f){p(this).wrapInner(s.call(this,f))}):this.each(function(){var f=p(this),g=f.contents();g.length?g.wrapAll(s):f.append(s)})},wrap:function(s){var f=F(s);return this.each(function(g){p(this).wrapAll(f?s.call(this,g):s)})},unwrap:function(s){return this.parent(s).not("body").each(function(){p(this).replaceWith(this.childNodes)}),this}}),p.expr.pseudos.hidden=function(s){return!p.expr.pseudos.visible(s)},p.expr.pseudos.visible=function(s){return!!(s.offsetWidth||s.offsetHeight||s.getClientRects().length)},p.ajaxSettings.xhr=function(){try{return new u.XMLHttpRequest}catch{}};var xs={0:200,1223:204},Ft=p.ajaxSettings.xhr();K.cors=!!Ft&&"withCredentials"in Ft,K.ajax=Ft=!!Ft,p.ajaxTransport(function(s){var f,g;if(K.cors||Ft&&!s.crossDomain)return{send:function(y,C){var T,A=s.xhr();if(A.open(s.type,s.url,s.async,s.username,s.password),s.xhrFields)for(T in s.xhrFields)A[T]=s.xhrFields[T];for(T in s.mimeType&&A.overrideMimeType&&A.overrideMimeType(s.mimeType),s.crossDomain||y["X-Requested-With"]||(y["X-Requested-With"]="XMLHttpRequest"),y)A.setRequestHeader(T,y[T]);f=function(q){return function(){f&&(f=g=A.onload=A.onerror=A.onabort=A.ontimeout=A.onreadystatechange=null,q==="abort"?A.abort():q==="error"?typeof A.status!="number"?C(0,"error"):C(A.status,A.statusText):C(xs[A.status]||A.status,A.statusText,(A.responseType||"text")!=="text"||typeof A.responseText!="string"?{binary:A.response}:{text:A.responseText},A.getAllResponseHeaders()))}},A.onload=f(),g=A.onerror=A.ontimeout=f("error"),A.onabort!==void 0?A.onabort=g:A.onreadystatechange=function(){A.readyState===4&&u.setTimeout(function(){f&&g()})},f=f("abort");try{A.send(s.hasContent&&s.data||null)}catch(q){if(f)throw q}},abort:function(){f&&f()}}}),p.ajaxPrefilter(function(s){s.crossDomain&&(s.contents.script=!1)}),p.ajaxSetup({accepts:{script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"},contents:{script:/\b(?:java|ecma)script\b/},converters:{"text script":function(s){return p.globalEval(s),s}}}),p.ajaxPrefilter("script",function(s){s.cache===void 0&&(s.cache=!1),s.crossDomain&&(s.type="GET")}),p.ajaxTransport("script",function(s){var f,g;if(s.crossDomain||s.scriptAttrs)return{send:function(y,C){f=p("<script>").attr(s.scriptAttrs||{}).prop({charset:s.scriptCharset,src:s.url}).on("load error",g=function(T){f.remove(),g=null,T&&C(T.type==="error"?404:200,T.type)}),N.head.appendChild(f[0])},abort:function(){g&&g()}}});var qo,ro=[],io=/(=)\?(?=&|$)|\?\?/;p.ajaxSetup({jsonp:"callback",jsonpCallback:function(){var s=ro.pop()||p.expando+"_"+Kr.guid++;return this[s]=!0,s}}),p.ajaxPrefilter("json jsonp",function(s,f,g){var y,C,T,A=s.jsonp!==!1&&(io.test(s.url)?"url":typeof s.data=="string"&&(s.contentType||"").indexOf("application/x-www-form-urlencoded")===0&&io.test(s.data)&&"data");if(A||s.dataTypes[0]==="jsonp")return y=s.jsonpCallback=F(s.jsonpCallback)?s.jsonpCallback():s.jsonpCallback,A?s[A]=s[A].replace(io,"$1"+y):s.jsonp!==!1&&(s.url+=(Ki.test(s.url)?"&":"?")+s.jsonp+"="+y),s.converters["script json"]=function(){return T||p.error(y+" was not called"),T[0]},s.dataTypes[0]="json",C=u[y],u[y]=function(){T=arguments},g.always(function(){C===void 0?p(u).removeProp(y):u[y]=C,s[y]&&(s.jsonpCallback=f.jsonpCallback,ro.push(y)),T&&F(C)&&C(T[0]),T=C=void 0}),"script"}),K.createHTMLDocument=((qo=N.implementation.createHTMLDocument("").body).innerHTML="<form></form><form></form>",qo.childNodes.length===2),p.parseHTML=function(s,f,g){return typeof s!="string"?[]:(typeof f=="boolean"&&(g=f,f=!1),f||(K.createHTMLDocument?((y=(f=N.implementation.createHTMLDocument("")).createElement("base")).href=N.location.href,f.head.appendChild(y)):f=N),T=!g&&[],(C=L.exec(s))?[f.createElement(C[1])]:(C=Ro([s],f,T),T&&T.length&&p(T).remove(),p.merge([],C.childNodes)));var y,C,T},p.fn.load=function(s,f,g){var y,C,T,A=this,q=s.indexOf(" ");return q>-1&&(y=lr(s.slice(q)),s=s.slice(0,q)),F(f)?(g=f,f=void 0):f&&typeof f=="object"&&(C="POST"),A.length>0&&p.ajax({url:s,type:C||"GET",dataType:"html",data:f}).done(function(X){T=arguments,A.html(y?p("<div>").append(p.parseHTML(X)).find(y):X)}).always(g&&function(X,re){A.each(function(){g.apply(this,T||[X.responseText,re,X])})}),this},p.expr.pseudos.animated=function(s){return p.grep(p.timers,function(f){return s===f.elem}).length},p.offset={setOffset:function(s,f,g){var y,C,T,A,q,X,re=p.css(s,"position"),he=p(s),ke={};re==="static"&&(s.style.position="relative"),q=he.offset(),T=p.css(s,"top"),X=p.css(s,"left"),(re==="absolute"||re==="fixed")&&(T+X).indexOf("auto")>-1?(A=(y=he.position()).top,C=y.left):(A=parseFloat(T)||0,C=parseFloat(X)||0),F(f)&&(f=f.call(s,g,p.extend({},q))),f.top!=null&&(ke.top=f.top-q.top+A),f.left!=null&&(ke.left=f.left-q.left+C),"using"in f?f.using.call(s,ke):he.css(ke)}},p.fn.extend({offset:function(s){if(arguments.length)return s===void 0?this:this.each(function(C){p.offset.setOffset(this,s,C)});var f,g,y=this[0];return y?y.getClientRects().length?(f=y.getBoundingClientRect(),g=y.ownerDocument.defaultView,{top:f.top+g.pageYOffset,left:f.left+g.pageXOffset}):{top:0,left:0}:void 0},position:function(){if(this[0]){var s,f,g,y=this[0],C={top:0,left:0};if(p.css(y,"position")==="fixed")f=y.getBoundingClientRect();else{for(f=this.offset(),g=y.ownerDocument,s=y.offsetParent||g.documentElement;s&&(s===g.body||s===g.documentElement)&&p.css(s,"position")==="static";)s=s.parentNode;s&&s!==y&&s.nodeType===1&&((C=p(s).offset()).top+=p.css(s,"borderTopWidth",!0),C.left+=p.css(s,"borderLeftWidth",!0))}return{top:f.top-C.top-p.css(y,"marginTop",!0),left:f.left-C.left-p.css(y,"marginLeft",!0)}}},offsetParent:function(){return this.map(function(){for(var s=this.offsetParent;s&&p.css(s,"position")==="static";)s=s.offsetParent;return s||Bt})}}),p.each({scrollLeft:"pageXOffset",scrollTop:"pageYOffset"},function(s,f){var g=f==="pageYOffset";p.fn[s]=function(y){return xe(this,function(C,T,A){var q;if($(C)?q=C:C.nodeType===9&&(q=C.defaultView),A===void 0)return q?q[f]:C[T];q?q.scrollTo(g?q.pageXOffset:A,g?A:q.pageYOffset):C[T]=A},s,y,arguments.length)}}),p.each(["top","left"],function(s,f){p.cssHooks[f]=Vi(K.pixelPosition,function(g,y){if(y)return y=ar(g,f),Ui.test(y)?p(g).position()[f]+"px":y})}),p.each({Height:"height",Width:"width"},function(s,f){p.each({padding:"inner"+s,content:f,"":"outer"+s},function(g,y){p.fn[y]=function(C,T){var A=arguments.length&&(g||typeof C!="boolean"),q=g||(C===!0||T===!0?"margin":"border");return xe(this,function(X,re,he){var ke;return $(X)?y.indexOf("outer")===0?X["inner"+s]:X.document.documentElement["client"+s]:X.nodeType===9?(ke=X.documentElement,Math.max(X.body["scroll"+s],ke["scroll"+s],X.body["offset"+s],ke["offset"+s],ke["client"+s])):he===void 0?p.css(X,re,q):p.style(X,re,he,q)},f,A?C:void 0,A)}})}),p.each(["ajaxStart","ajaxStop","ajaxComplete","ajaxError","ajaxSuccess","ajaxSend"],function(s,f){p.fn[f]=function(g){return this.on(f,g)}}),p.fn.extend({bind:function(s,f,g){return this.on(s,null,f,g)},unbind:function(s,f){return this.off(s,null,f)},delegate:function(s,f,g,y){return this.on(f,s,g,y)},undelegate:function(s,f,g){return arguments.length===1?this.off(s,"**"):this.off(f,s||"**",g)},hover:function(s,f){return this.mouseenter(s).mouseleave(f||s)}}),p.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "),function(s,f){p.fn[f]=function(g,y){return arguments.length>0?this.on(f,null,g,y):this.trigger(f)}});var ur=/^[\s\uFEFF\xA0]+|([^\s\uFEFF\xA0])[\s\uFEFF\xA0]+$/g;p.proxy=function(s,f){var g,y,C;if(typeof f=="string"&&(g=s[f],f=s,s=g),F(s))return y=w.call(arguments,2),C=function(){return s.apply(f||this,y.concat(w.call(arguments)))},C.guid=s.guid=s.guid||p.guid++,C},p.holdReady=function(s){s?p.readyWait++:p.ready(!0)},p.isArray=Array.isArray,p.parseJSON=JSON.parse,p.nodeName=Z,p.isFunction=F,p.isWindow=$,p.camelCase=ot,p.type=ce,p.now=Date.now,p.isNumeric=function(s){var f=p.type(s);return(f==="number"||f==="string")&&!isNaN(s-parseFloat(s))},p.trim=function(s){return s==null?"":(s+"").replace(ur,"$1")},(l=(function(){return p}).apply(i,[]))===void 0||(n.exports=l);var Wo=u.jQuery,Vo=u.$;return p.noConflict=function(s){return u.$===p&&(u.$=Vo),s&&u.jQuery===p&&(u.jQuery=Wo),p},h===void 0&&(u.jQuery=u.$=p),p})}},t={};function e(n){var i=t[n];if(i!==void 0)return i.exports;var l=t[n]={exports:{}};return r[n].call(l.exports,l,l.exports,e),l.exports}(function(){var n=e(692);window.jQuery=n,window.$=n})()})()),Da}Bd();const Dd=Tt`
<svg height="20" viewBox="0 0 20 20" width="20" xmlns="http://www.w3.org/2000/svg">
    <path
        class="fill-color"
        d="m15.6111048 9.3708338-9.52237183 9.5222966-5.14363353 1.0897111c-.42296707.0896082-.83849202-.1806298-.92810097-.6035935-.02266463-.1069795-.02266463-.2175207 0-.3245001l1.08971974-5.1435929 9.52237189-9.52229656zm-10.89310224 5.9110366-2.78094924-.5403869-.67567462 3.166657.83033407.8303275 3.16668096-.6756703zm14.82724244-12.05935921c.6114418.61143705.6055516 1.6086709-.0131615 2.22737904l-2.2405581 2.24054036-4.9820147-4.98197536 2.2405581-2.24054036c.618713-.61870814 1.6159506-.62460252 2.2273925-.01316547z"
        fill-rule="evenodd" />
</svg>
`;class Nd extends on{static get styles(){return bt`
      :host {
        width: var(--iconWidth, 'auto');
        height: var(--iconHeight, 'auto');
      }

      .fill-color {
        fill: var(--iconFillColor);
      }

      .stroke-color {
        stroke: var(--iconStrokeColor);
      }
    `}render(){return Dd}}customElements.define("ia-icon-edit-pencil",Nd);var za={};var Fa;function zd(){return Fa||(Fa=1,(function(r){r(jQuery)})(function(r){var t=0,e=Array.prototype.slice;return r.cleanData=(function(n){return function(i){var l,u,h;for(h=0;(u=i[h])!=null;h++)try{l=r._data(u,"events"),l&&l.remove&&r(u).triggerHandler("remove")}catch{}n(i)}})(r.cleanData),r.widget=function(n,i,l){var u,h,v,b={},w=n.split(".")[0];n=n.split(".")[1];var x=w+"-"+n;return l||(l=i,i=r.Widget),r.isArray(l)&&(l=r.extend.apply(null,[{}].concat(l))),r.expr[":"][x.toLowerCase()]=function(P){return!!r.data(P,x)},r[w]=r[w]||{},u=r[w][n],h=r[w][n]=function(P,O){if(!this._createWidget)return new h(P,O);arguments.length&&this._createWidget(P,O)},r.extend(h,u,{version:l.version,_proto:r.extend({},l),_childConstructors:[]}),v=new i,v.options=r.widget.extend({},v.options),r.each(l,function(P,O){if(!r.isFunction(O)){b[P]=O;return}b[P]=(function(){function I(){return i.prototype[P].apply(this,arguments)}function R(B){return i.prototype[P].apply(this,B)}return function(){var B=this._super,z=this._superApply,W;return this._super=I,this._superApply=R,W=O.apply(this,arguments),this._super=B,this._superApply=z,W}})()}),h.prototype=r.widget.extend(v,{widgetEventPrefix:u&&v.widgetEventPrefix||n},b,{constructor:h,namespace:w,widgetName:n,widgetFullName:x}),u?(r.each(u._childConstructors,function(P,O){var I=O.prototype;r.widget(I.namespace+"."+I.widgetName,h,O._proto)}),delete u._childConstructors):i._childConstructors.push(h),r.widget.bridge(n,h),h},r.widget.extend=function(n){for(var i=e.call(arguments,1),l=0,u=i.length,h,v;l<u;l++)for(h in i[l])v=i[l][h],i[l].hasOwnProperty(h)&&v!==void 0&&(r.isPlainObject(v)?n[h]=r.isPlainObject(n[h])?r.widget.extend({},n[h],v):r.widget.extend({},v):n[h]=v);return n},r.widget.bridge=function(n,i){var l=i.prototype.widgetFullName||n;r.fn[n]=function(u){var h=typeof u=="string",v=e.call(arguments,1),b=this;return h?!this.length&&u==="instance"?b=void 0:this.each(function(){var w,x=r.data(this,l);if(u==="instance")return b=x,!1;if(!x)return r.error("cannot call methods on "+n+" prior to initialization; attempted to call method '"+u+"'");if(!r.isFunction(x[u])||u.charAt(0)==="_")return r.error("no such method '"+u+"' for "+n+" widget instance");if(w=x[u].apply(x,v),w!==x&&w!==void 0)return b=w&&w.jquery?b.pushStack(w.get()):w,!1}):(v.length&&(u=r.widget.extend.apply(null,[u].concat(v))),this.each(function(){var w=r.data(this,l);w?(w.option(u||{}),w._init&&w._init()):r.data(this,l,new i(u,this))})),b}},r.Widget=function(){},r.Widget._childConstructors=[],r.Widget.prototype={widgetName:"widget",widgetEventPrefix:"",defaultElement:"<div>",options:{classes:{},disabled:!1,create:null},_createWidget:function(n,i){i=r(i||this.defaultElement||this)[0],this.element=r(i),this.uuid=t++,this.eventNamespace="."+this.widgetName+this.uuid,this.bindings=r(),this.hoverable=r(),this.focusable=r(),this.classesElementLookup={},i!==this&&(r.data(i,this.widgetFullName,this),this._on(!0,this.element,{remove:function(l){l.target===i&&this.destroy()}}),this.document=r(i.style?i.ownerDocument:i.document||i),this.window=r(this.document[0].defaultView||this.document[0].parentWindow)),this.options=r.widget.extend({},this.options,this._getCreateOptions(),n),this._create(),this.options.disabled&&this._setOptionDisabled(this.options.disabled),this._trigger("create",null,this._getCreateEventData()),this._init()},_getCreateOptions:function(){return{}},_getCreateEventData:r.noop,_create:r.noop,_init:r.noop,destroy:function(){var n=this;this._destroy(),r.each(this.classesElementLookup,function(i,l){n._removeClass(l,i)}),this.element.off(this.eventNamespace).removeData(this.widgetFullName),this.widget().off(this.eventNamespace).removeAttr("aria-disabled"),this.bindings.off(this.eventNamespace)},_destroy:r.noop,widget:function(){return this.element},option:function(n,i){var l=n,u,h,v;if(arguments.length===0)return r.widget.extend({},this.options);if(typeof n=="string")if(l={},u=n.split("."),n=u.shift(),u.length){for(h=l[n]=r.widget.extend({},this.options[n]),v=0;v<u.length-1;v++)h[u[v]]=h[u[v]]||{},h=h[u[v]];if(n=u.pop(),arguments.length===1)return h[n]===void 0?null:h[n];h[n]=i}else{if(arguments.length===1)return this.options[n]===void 0?null:this.options[n];l[n]=i}return this._setOptions(l),this},_setOptions:function(n){var i;for(i in n)this._setOption(i,n[i]);return this},_setOption:function(n,i){return n==="classes"&&this._setOptionClasses(i),this.options[n]=i,n==="disabled"&&this._setOptionDisabled(i),this},_setOptionClasses:function(n){var i,l,u;for(i in n)u=this.classesElementLookup[i],!(n[i]===this.options.classes[i]||!u||!u.length)&&(l=r(u.get()),this._removeClass(u,i),l.addClass(this._classes({element:l,keys:i,classes:n,add:!0})))},_setOptionDisabled:function(n){this._toggleClass(this.widget(),this.widgetFullName+"-disabled",null,!!n),n&&(this._removeClass(this.hoverable,null,"ui-state-hover"),this._removeClass(this.focusable,null,"ui-state-focus"))},enable:function(){return this._setOptions({disabled:!1})},disable:function(){return this._setOptions({disabled:!0})},_classes:function(n){var i=[],l=this;n=r.extend({element:this.element,classes:this.options.classes||{}},n);function u(h,v){var b,w;for(w=0;w<h.length;w++)b=l.classesElementLookup[h[w]]||r(),n.add?b=r(r.unique(b.get().concat(n.element.get()))):b=r(b.not(n.element).get()),l.classesElementLookup[h[w]]=b,i.push(h[w]),v&&n.classes[h[w]]&&i.push(n.classes[h[w]])}return this._on(n.element,{remove:"_untrackClassesElement"}),n.keys&&u(n.keys.match(/\S+/g)||[],!0),n.extra&&u(n.extra.match(/\S+/g)||[]),i.join(" ")},_untrackClassesElement:function(n){var i=this;r.each(i.classesElementLookup,function(l,u){r.inArray(n.target,u)!==-1&&(i.classesElementLookup[l]=r(u.not(n.target).get()))})},_removeClass:function(n,i,l){return this._toggleClass(n,i,l,!1)},_addClass:function(n,i,l){return this._toggleClass(n,i,l,!0)},_toggleClass:function(n,i,l,u){u=typeof u=="boolean"?u:l;var h=typeof n=="string"||n===null,v={extra:h?i:l,keys:h?n:i,element:h?this.element:n,add:u};return v.element.toggleClass(this._classes(v),u),this},_on:function(n,i,l){var u,h=this;typeof n!="boolean"&&(l=i,i=n,n=!1),l?(i=u=r(i),this.bindings=this.bindings.add(i)):(l=i,i=this.element,u=this.widget()),r.each(l,function(v,b){function w(){if(!(!n&&(h.options.disabled===!0||r(this).hasClass("ui-state-disabled"))))return(typeof b=="string"?h[b]:b).apply(h,arguments)}typeof b!="string"&&(w.guid=b.guid=b.guid||w.guid||r.guid++);var x=v.match(/^([\w:-]*)\s*(.*)$/),P=x[1]+h.eventNamespace,O=x[2];O?u.on(P,O,w):i.on(P,w)})},_off:function(n,i){i=(i||"").split(" ").join(this.eventNamespace+" ")+this.eventNamespace,n.off(i).off(i),this.bindings=r(this.bindings.not(n).get()),this.focusable=r(this.focusable.not(n).get()),this.hoverable=r(this.hoverable.not(n).get())},_delay:function(n,i){function l(){return(typeof n=="string"?u[n]:n).apply(u,arguments)}var u=this;return setTimeout(l,i||0)},_hoverable:function(n){this.hoverable=this.hoverable.add(n),this._on(n,{mouseenter:function(i){this._addClass(r(i.currentTarget),null,"ui-state-hover")},mouseleave:function(i){this._removeClass(r(i.currentTarget),null,"ui-state-hover")}})},_focusable:function(n){this.focusable=this.focusable.add(n),this._on(n,{focusin:function(i){this._addClass(r(i.currentTarget),null,"ui-state-focus")},focusout:function(i){this._removeClass(r(i.currentTarget),null,"ui-state-focus")}})},_trigger:function(n,i,l){var u,h,v=this.options[n];if(l=l||{},i=r.Event(i),i.type=(n===this.widgetEventPrefix?n:this.widgetEventPrefix+n).toLowerCase(),i.target=this.element[0],h=i.originalEvent,h)for(u in h)u in i||(i[u]=h[u]);return this.element.trigger(i,l),!(r.isFunction(v)&&v.apply(this.element[0],[i].concat(l))===!1||i.isDefaultPrevented())}},r.each({show:"fadeIn",hide:"fadeOut"},function(n,i){r.Widget.prototype["_"+n]=function(l,u,h){typeof u=="string"&&(u={effect:u});var v,b=u?u===!0||typeof u=="number"?i:u.effect||i:n;u=u||{},typeof u=="number"&&(u={duration:u}),v=!r.isEmptyObject(u),u.complete=h,u.delay&&l.delay(u.delay),v&&r.effects&&r.effects.effect[b]?l[n](u):b!==n&&l[b]?l[b](u.duration,u.easing,h):l.queue(function(w){r(this)[n](),h&&h.call(l[0]),w()})}}),r.widget})),za}zd();var Ua={};var Ha;function Fd(){return Ha||(Ha=1,(function(r){r(jQuery)})(function(r){var t=!1;return r(document).on("mouseup",function(){t=!1}),r.widget("ui.mouse",{version:"1.12.1",options:{cancel:"input, textarea, button, select, option",distance:1,delay:0},_mouseInit:function(){var e=this;this.element.on("mousedown."+this.widgetName,function(n){return e._mouseDown(n)}).on("click."+this.widgetName,function(n){if(r.data(n.target,e.widgetName+".preventClickEvent")===!0)return r.removeData(n.target,e.widgetName+".preventClickEvent"),n.stopImmediatePropagation(),!1}),this.started=!1},_mouseDestroy:function(){this.element.off("."+this.widgetName),this._mouseMoveDelegate&&this.document.off("mousemove."+this.widgetName,this._mouseMoveDelegate).off("mouseup."+this.widgetName,this._mouseUpDelegate)},_mouseDown:function(e){if(!t){this._mouseMoved=!1,this._mouseStarted&&this._mouseUp(e),this._mouseDownEvent=e;var n=this,i=e.which===1,l=typeof this.options.cancel=="string"&&e.target.nodeName?r(e.target).closest(this.options.cancel).length:!1;return!i||l||!this._mouseCapture(e)?!0:(this.mouseDelayMet=!this.options.delay,this.mouseDelayMet||(this._mouseDelayTimer=setTimeout(function(){n.mouseDelayMet=!0},this.options.delay)),this._mouseDistanceMet(e)&&this._mouseDelayMet(e)&&(this._mouseStarted=this._mouseStart(e)!==!1,!this._mouseStarted)?(e.preventDefault(),!0):(r.data(e.target,this.widgetName+".preventClickEvent")===!0&&r.removeData(e.target,this.widgetName+".preventClickEvent"),this._mouseMoveDelegate=function(u){return n._mouseMove(u)},this._mouseUpDelegate=function(u){return n._mouseUp(u)},this.document.on("mousemove."+this.widgetName,this._mouseMoveDelegate).on("mouseup."+this.widgetName,this._mouseUpDelegate),e.preventDefault(),t=!0,!0))}},_mouseMove:function(e){if(this._mouseMoved){if(r.ui.ie&&(!document.documentMode||document.documentMode<9)&&!e.button)return this._mouseUp(e);if(!e.which){if(e.originalEvent.altKey||e.originalEvent.ctrlKey||e.originalEvent.metaKey||e.originalEvent.shiftKey)this.ignoreMissingWhich=!0;else if(!this.ignoreMissingWhich)return this._mouseUp(e)}}return(e.which||e.button)&&(this._mouseMoved=!0),this._mouseStarted?(this._mouseDrag(e),e.preventDefault()):(this._mouseDistanceMet(e)&&this._mouseDelayMet(e)&&(this._mouseStarted=this._mouseStart(this._mouseDownEvent,e)!==!1,this._mouseStarted?this._mouseDrag(e):this._mouseUp(e)),!this._mouseStarted)},_mouseUp:function(e){this.document.off("mousemove."+this.widgetName,this._mouseMoveDelegate).off("mouseup."+this.widgetName,this._mouseUpDelegate),this._mouseStarted&&(this._mouseStarted=!1,e.target===this._mouseDownEvent.target&&r.data(e.target,this.widgetName+".preventClickEvent",!0),this._mouseStop(e)),this._mouseDelayTimer&&(clearTimeout(this._mouseDelayTimer),delete this._mouseDelayTimer),this.ignoreMissingWhich=!1,t=!1,e.preventDefault()},_mouseDistanceMet:function(e){return Math.max(Math.abs(this._mouseDownEvent.pageX-e.pageX),Math.abs(this._mouseDownEvent.pageY-e.pageY))>=this.options.distance},_mouseDelayMet:function(){return this.mouseDelayMet},_mouseStart:function(){},_mouseDrag:function(){},_mouseStop:function(){},_mouseCapture:function(){return!0}})})),Ua}Fd();(function(r){if(r.support.touch="ontouchend"in document,!r.support.touch)return;var t=r.ui.mouse.prototype,e=t._mouseInit,n=t._mouseDestroy,i;function l(u,h){if(!(u.originalEvent.touches.length>1)){u.preventDefault();var v=u.originalEvent.changedTouches[0],b=document.createEvent("MouseEvents");b.initMouseEvent(h,!0,!0,window,1,v.screenX,v.screenY,v.clientX,v.clientY,!1,!1,!1,!1,0,null),u.target.dispatchEvent(b)}}t._touchStart=function(u){var h=this;i||!h._mouseCapture(u.originalEvent.changedTouches[0])||(i=!0,h._touchMoved=!1,l(u,"mouseover"),l(u,"mousemove"),l(u,"mousedown"))},t._touchMove=function(u){i&&(this._touchMoved=!0,l(u,"mousemove"))},t._touchEnd=function(u){i&&(l(u,"mouseup"),l(u,"mouseout"),this._touchMoved||l(u,"click"),i=!1)},t._mouseInit=function(){var u=this;u.element.bind({touchstart:r.proxy(u,"_touchStart"),touchmove:r.proxy(u,"_touchMove"),touchend:r.proxy(u,"_touchEnd")}),e.call(u)},t._mouseDestroy=function(){var u=this;u.element.unbind({touchstart:r.proxy(u,"_touchStart"),touchmove:r.proxy(u,"_touchMove"),touchend:r.proxy(u,"_touchEnd")}),n.call(u)}})(jQuery);var qa={};var Wa;function Ud(){return Wa||(Wa=1,(function(r){r(jQuery)})(function(r){return r.widget("ui.slider",r.ui.mouse,{version:"1.12.1",widgetEventPrefix:"slide",options:{animate:!1,classes:{"ui-slider":"ui-corner-all","ui-slider-handle":"ui-corner-all","ui-slider-range":"ui-corner-all ui-widget-header"},distance:0,max:100,min:0,orientation:"horizontal",range:!1,step:1,value:0,values:null,change:null,slide:null,start:null,stop:null},numPages:5,_create:function(){this._keySliding=!1,this._mouseSliding=!1,this._animateOff=!0,this._handleIndex=null,this._detectOrientation(),this._mouseInit(),this._calculateNewMax(),this._addClass("ui-slider ui-slider-"+this.orientation,"ui-widget ui-widget-content"),this._refresh(),this._animateOff=!1},_refresh:function(){this._createRange(),this._createHandles(),this._setupEvents(),this._refreshValue()},_createHandles:function(){var t,e,n=this.options,i=this.element.find(".ui-slider-handle"),l="<span tabindex='0'></span>",u=[];for(e=n.values&&n.values.length||1,i.length>e&&(i.slice(e).remove(),i=i.slice(0,e)),t=i.length;t<e;t++)u.push(l);this.handles=i.add(r(u.join("")).appendTo(this.element)),this._addClass(this.handles,"ui-slider-handle","ui-state-default"),this.handle=this.handles.eq(0),this.handles.each(function(h){r(this).data("ui-slider-handle-index",h).attr("tabIndex",0)})},_createRange:function(){var t=this.options;t.range?(t.range===!0&&(t.values?t.values.length&&t.values.length!==2?t.values=[t.values[0],t.values[0]]:r.isArray(t.values)&&(t.values=t.values.slice(0)):t.values=[this._valueMin(),this._valueMin()]),!this.range||!this.range.length?(this.range=r("<div>").appendTo(this.element),this._addClass(this.range,"ui-slider-range")):(this._removeClass(this.range,"ui-slider-range-min ui-slider-range-max"),this.range.css({left:"",bottom:""})),(t.range==="min"||t.range==="max")&&this._addClass(this.range,"ui-slider-range-"+t.range)):(this.range&&this.range.remove(),this.range=null)},_setupEvents:function(){this._off(this.handles),this._on(this.handles,this._handleEvents),this._hoverable(this.handles),this._focusable(this.handles)},_destroy:function(){this.handles.remove(),this.range&&this.range.remove(),this._mouseDestroy()},_mouseCapture:function(t){var e,n,i,l,u,h,v,b,w=this,x=this.options;return x.disabled||(this.elementSize={width:this.element.outerWidth(),height:this.element.outerHeight()},this.elementOffset=this.element.offset(),e={x:t.pageX,y:t.pageY},n=this._normValueFromMouse(e),i=this._valueMax()-this._valueMin()+1,this.handles.each(function(P){var O=Math.abs(n-w.values(P));(i>O||i===O&&(P===w._lastChangedValue||w.values(P)===x.min))&&(i=O,l=r(this),u=P)}),h=this._start(t,u),h===!1)?!1:(this._mouseSliding=!0,this._handleIndex=u,this._addClass(l,null,"ui-state-active"),l.trigger("focus"),v=l.offset(),b=!r(t.target).parents().addBack().is(".ui-slider-handle"),this._clickOffset=b?{left:0,top:0}:{left:t.pageX-v.left-l.width()/2,top:t.pageY-v.top-l.height()/2-(parseInt(l.css("borderTopWidth"),10)||0)-(parseInt(l.css("borderBottomWidth"),10)||0)+(parseInt(l.css("marginTop"),10)||0)},this.handles.hasClass("ui-state-hover")||this._slide(t,u,n),this._animateOff=!0,!0)},_mouseStart:function(){return!0},_mouseDrag:function(t){var e={x:t.pageX,y:t.pageY},n=this._normValueFromMouse(e);return this._slide(t,this._handleIndex,n),!1},_mouseStop:function(t){return this._removeClass(this.handles,null,"ui-state-active"),this._mouseSliding=!1,this._stop(t,this._handleIndex),this._change(t,this._handleIndex),this._handleIndex=null,this._clickOffset=null,this._animateOff=!1,!1},_detectOrientation:function(){this.orientation=this.options.orientation==="vertical"?"vertical":"horizontal"},_normValueFromMouse:function(t){var e,n,i,l,u;return this.orientation==="horizontal"?(e=this.elementSize.width,n=t.x-this.elementOffset.left-(this._clickOffset?this._clickOffset.left:0)):(e=this.elementSize.height,n=t.y-this.elementOffset.top-(this._clickOffset?this._clickOffset.top:0)),i=n/e,i>1&&(i=1),i<0&&(i=0),this.orientation==="vertical"&&(i=1-i),l=this._valueMax()-this._valueMin(),u=this._valueMin()+i*l,this._trimAlignValue(u)},_uiHash:function(t,e,n){var i={handle:this.handles[t],handleIndex:t,value:e!==void 0?e:this.value()};return this._hasMultipleValues()&&(i.value=e!==void 0?e:this.values(t),i.values=n||this.values()),i},_hasMultipleValues:function(){return this.options.values&&this.options.values.length},_start:function(t,e){return this._trigger("start",t,this._uiHash(e))},_slide:function(t,e,n){var i,l,u=this.value(),h=this.values();this._hasMultipleValues()&&(l=this.values(e?0:1),u=this.values(e),this.options.values.length===2&&this.options.range===!0&&(n=e===0?Math.min(l,n):Math.max(l,n)),h[e]=n),n!==u&&(i=this._trigger("slide",t,this._uiHash(e,n,h)),i!==!1&&(this._hasMultipleValues()?this.values(e,n):this.value(n)))},_stop:function(t,e){this._trigger("stop",t,this._uiHash(e))},_change:function(t,e){!this._keySliding&&!this._mouseSliding&&(this._lastChangedValue=e,this._trigger("change",t,this._uiHash(e)))},value:function(t){if(arguments.length){this.options.value=this._trimAlignValue(t),this._refreshValue(),this._change(null,0);return}return this._value()},values:function(t,e){var n,i,l;if(arguments.length>1){this.options.values[t]=this._trimAlignValue(e),this._refreshValue(),this._change(null,t);return}if(arguments.length)if(r.isArray(arguments[0])){for(n=this.options.values,i=arguments[0],l=0;l<n.length;l+=1)n[l]=this._trimAlignValue(i[l]),this._change(null,l);this._refreshValue()}else return this._hasMultipleValues()?this._values(t):this.value();else return this._values()},_setOption:function(t,e){var n,i=0;switch(t==="range"&&this.options.range===!0&&(e==="min"?(this.options.value=this._values(0),this.options.values=null):e==="max"&&(this.options.value=this._values(this.options.values.length-1),this.options.values=null)),r.isArray(this.options.values)&&(i=this.options.values.length),this._super(t,e),t){case"orientation":this._detectOrientation(),this._removeClass("ui-slider-horizontal ui-slider-vertical")._addClass("ui-slider-"+this.orientation),this._refreshValue(),this.options.range&&this._refreshRange(e),this.handles.css(e==="horizontal"?"bottom":"left","");break;case"value":this._animateOff=!0,this._refreshValue(),this._change(null,0),this._animateOff=!1;break;case"values":for(this._animateOff=!0,this._refreshValue(),n=i-1;n>=0;n--)this._change(null,n);this._animateOff=!1;break;case"step":case"min":case"max":this._animateOff=!0,this._calculateNewMax(),this._refreshValue(),this._animateOff=!1;break;case"range":this._animateOff=!0,this._refresh(),this._animateOff=!1;break}},_setOptionDisabled:function(t){this._super(t),this._toggleClass(null,"ui-state-disabled",!!t)},_value:function(){var t=this.options.value;return t=this._trimAlignValue(t),t},_values:function(t){var e,n,i;if(arguments.length)return e=this.options.values[t],e=this._trimAlignValue(e),e;if(this._hasMultipleValues()){for(n=this.options.values.slice(),i=0;i<n.length;i+=1)n[i]=this._trimAlignValue(n[i]);return n}else return[]},_trimAlignValue:function(t){if(t<=this._valueMin())return this._valueMin();if(t>=this._valueMax())return this._valueMax();var e=this.options.step>0?this.options.step:1,n=(t-this._valueMin())%e,i=t-n;return Math.abs(n)*2>=e&&(i+=n>0?e:-e),parseFloat(i.toFixed(5))},_calculateNewMax:function(){var t=this.options.max,e=this._valueMin(),n=this.options.step,i=Math.round((t-e)/n)*n;t=i+e,t>this.options.max&&(t-=n),this.max=parseFloat(t.toFixed(this._precision()))},_precision:function(){var t=this._precisionOf(this.options.step);return this.options.min!==null&&(t=Math.max(t,this._precisionOf(this.options.min))),t},_precisionOf:function(t){var e=t.toString(),n=e.indexOf(".");return n===-1?0:e.length-n-1},_valueMin:function(){return this.options.min},_valueMax:function(){return this.max},_refreshRange:function(t){t==="vertical"&&this.range.css({width:"",left:""}),t==="horizontal"&&this.range.css({height:"",bottom:""})},_refreshValue:function(){var t,e,n,i,l,u=this.options.range,h=this.options,v=this,b=this._animateOff?!1:h.animate,w={};this._hasMultipleValues()?this.handles.each(function(x){e=(v.values(x)-v._valueMin())/(v._valueMax()-v._valueMin())*100,w[v.orientation==="horizontal"?"left":"bottom"]=e+"%",r(this).stop(1,1)[b?"animate":"css"](w,h.animate),v.options.range===!0&&(v.orientation==="horizontal"?(x===0&&v.range.stop(1,1)[b?"animate":"css"]({left:e+"%"},h.animate),x===1&&v.range[b?"animate":"css"]({width:e-t+"%"},{queue:!1,duration:h.animate})):(x===0&&v.range.stop(1,1)[b?"animate":"css"]({bottom:e+"%"},h.animate),x===1&&v.range[b?"animate":"css"]({height:e-t+"%"},{queue:!1,duration:h.animate}))),t=e}):(n=this.value(),i=this._valueMin(),l=this._valueMax(),e=l!==i?(n-i)/(l-i)*100:0,w[this.orientation==="horizontal"?"left":"bottom"]=e+"%",this.handle.stop(1,1)[b?"animate":"css"](w,h.animate),u==="min"&&this.orientation==="horizontal"&&this.range.stop(1,1)[b?"animate":"css"]({width:e+"%"},h.animate),u==="max"&&this.orientation==="horizontal"&&this.range.stop(1,1)[b?"animate":"css"]({width:100-e+"%"},h.animate),u==="min"&&this.orientation==="vertical"&&this.range.stop(1,1)[b?"animate":"css"]({height:e+"%"},h.animate),u==="max"&&this.orientation==="vertical"&&this.range.stop(1,1)[b?"animate":"css"]({height:100-e+"%"},h.animate))},_handleEvents:{keydown:function(t){var e,n,i,l,u=r(t.target).data("ui-slider-handle-index");switch(t.keyCode){case r.ui.keyCode.HOME:case r.ui.keyCode.END:case r.ui.keyCode.PAGE_UP:case r.ui.keyCode.PAGE_DOWN:case r.ui.keyCode.UP:case r.ui.keyCode.RIGHT:case r.ui.keyCode.DOWN:case r.ui.keyCode.LEFT:if(t.preventDefault(),!this._keySliding&&(this._keySliding=!0,this._addClass(r(t.target),null,"ui-state-active"),e=this._start(t,u),e===!1))return;break}switch(l=this.options.step,this._hasMultipleValues()?n=i=this.values(u):n=i=this.value(),t.keyCode){case r.ui.keyCode.HOME:i=this._valueMin();break;case r.ui.keyCode.END:i=this._valueMax();break;case r.ui.keyCode.PAGE_UP:i=this._trimAlignValue(n+(this._valueMax()-this._valueMin())/this.numPages);break;case r.ui.keyCode.PAGE_DOWN:i=this._trimAlignValue(n-(this._valueMax()-this._valueMin())/this.numPages);break;case r.ui.keyCode.UP:case r.ui.keyCode.RIGHT:if(n===this._valueMax())return;i=this._trimAlignValue(n+l);break;case r.ui.keyCode.DOWN:case r.ui.keyCode.LEFT:if(n===this._valueMin())return;i=this._trimAlignValue(n-l);break}this._slide(t,u,i)},keyup:function(t){var e=r(t.target).data("ui-slider-handle-index");this._keySliding&&(this._keySliding=!1,this._stop(t,e),this._change(t,e),this._removeClass(r(t.target),null,"ui-state-active"))}}})})),qa}Ud();(function(r,t,e){var n={html:!1,photo:!1,iframe:!1,inline:!1,transition:"elastic",speed:300,fadeOut:300,width:!1,initialWidth:"600",innerWidth:!1,maxWidth:!1,height:!1,initialHeight:"450",innerHeight:!1,maxHeight:!1,scalePhotos:!0,scrolling:!0,opacity:.9,preloading:!0,className:!1,overlayClose:!0,escKey:!0,arrowKey:!0,top:!1,bottom:!1,left:!1,right:!1,fixed:!1,data:void 0,closeButton:!0,fastIframe:!0,open:!1,reposition:!0,loop:!0,slideshow:!1,slideshowAuto:!0,slideshowSpeed:2500,slideshowStart:"start slideshow",slideshowStop:"stop slideshow",photoRegex:/\.(gif|png|jp(e|g|eg)|bmp|ico|webp|jxr|svg)((#|\?).*)?$/i,retinaImage:!1,retinaUrl:!1,retinaSuffix:"@2x.$1",current:"image {current} of {total}",previous:"previous",next:"next",close:"close",xhrError:"This content failed to load.",imgError:"This image failed to load.",returnFocus:!0,trapFocus:!0,onOpen:!1,onLoad:!1,onComplete:!1,onCleanup:!1,onClosed:!1,rel:function(){return this.rel},href:function(){return r(this).attr("href")},title:function(){return this.title},createImg:function(){var we=new Image,Ae=r(this).data("cbox-img-attrs");return typeof Ae=="object"&&r.each(Ae,function(Ne,be){we[Ne]=be}),we},createIframe:function(){var we=t.createElement("iframe"),Ae=r(this).data("cbox-iframe-attrs");return typeof Ae=="object"&&r.each(Ae,function(Ne,be){we[Ne]=be}),"frameBorder"in we&&(we.frameBorder=0),"allowTransparency"in we&&(we.allowTransparency="true"),we.name=new Date().getTime(),we.allowFullscreen=!0,we}},i="colorbox",l="cbox",u=l+"Element",h=l+"_open",v=l+"_load",b=l+"_complete",w=l+"_cleanup",x=l+"_closed",P=l+"_purge",O,I,R,B,z,W,K,F,$,N,V,G,ce,ge,p,ne,de,se,ee,U,Z=r("<a/>"),L,pe,Ie,je,tt,Ve,ve,Ye,kt,nt,Pt,Be,J="div",Se=0,xe={},De;function Re(we,Ae,Ne){var be=t.createElement(we);return Ae&&(be.id=l+Ae),Ne&&(be.style.cssText=Ne),r(be)}function Te(){return e.innerHeight?e.innerHeight:r(e).height()}function ot(we,Ae){Ae!==Object(Ae)&&(Ae={}),this.cache={},this.el=we,this.value=function(Ne){var be;return this.cache[Ne]===void 0&&(be=r(this.el).attr("data-cbox-"+Ne),be!==void 0?this.cache[Ne]=be:Ae[Ne]!==void 0?this.cache[Ne]=Ae[Ne]:n[Ne]!==void 0&&(this.cache[Ne]=n[Ne])),this.cache[Ne]},this.get=function(Ne){var be=this.value(Ne);return r.isFunction(be)?be.call(this.el,this):be}}function et(we){var Ae=$.length,Ne=(Ve+we)%Ae;return Ne<0?Ae+Ne:Ne}function ze(we,Ae){return Math.round((/%/.test(we)?(Ae==="x"?N.width():Te())/100:1)*parseInt(we,10))}function Pe(we,Ae){return we.get("photo")||we.get("photoRegex").test(Ae)}function at(we,Ae){return we.get("retinaUrl")&&e.devicePixelRatio>1?Ae.replace(we.get("photoRegex"),we.get("retinaSuffix")):Ae}function _e(we){"contains"in I[0]&&!I[0].contains(we.target)&&we.target!==O[0]&&(we.stopPropagation(),I.focus())}function Fe(we){Fe.str!==we&&(I.add(O).removeClass(Fe.str).addClass(we),Fe.str=we)}function Ue(we){Ve=0,we&&we!==!1&&we!=="nofollow"?($=r("."+u).filter(function(){var Ae=r.data(this,i),Ne=new ot(this,Ae);return Ne.get("rel")===we}),Ve=$.index(L.el),Ve===-1&&($=$.add(L.el),Ve=$.length-1)):$=r(L.el)}function Le(we){r(t).trigger(we),Z.triggerHandler(we)}var lt=(function(){var we,Ae=l+"Slideshow_",Ne="click."+l,be;function He(){clearTimeout(be)}function Je(){(L.get("loop")||$[Ve+1])&&(He(),be=setTimeout(Be.next,L.get("slideshowSpeed")))}function Ke(){ne.html(L.get("slideshowStop")).unbind(Ne).one(Ne,dt),Z.bind(b,Je).bind(v,He),I.removeClass(Ae+"off").addClass(Ae+"on")}function dt(){He(),Z.unbind(b,Je).unbind(v,He),ne.html(L.get("slideshowStart")).unbind(Ne).one(Ne,function(){Be.next(),Ke()}),I.removeClass(Ae+"on").addClass(Ae+"off")}function Mt(){we=!1,ne.hide(),He(),Z.unbind(b,Je).unbind(v,He),I.removeClass(Ae+"off "+Ae+"on")}return function(){we?L.get("slideshow")||(Z.unbind(w,Mt),Mt()):L.get("slideshow")&&$[1]&&(we=!0,Z.one(w,Mt),L.get("slideshowAuto")?Ke():dt(),ne.show())}})();function ct(we){var Ae;if(!nt){if(Ae=r(we).data(i),L=new ot(we,Ae),Ue(L.get("rel")),!Ye){Ye=kt=!0,Fe(L.get("className")),I.css({visibility:"hidden",display:"block",opacity:""}),V=Re(J,"LoadedContent","width:0; height:0; overflow:hidden; visibility:hidden"),B.css({width:"",height:""}).append(V),pe=z.height()+F.height()+B.outerHeight(!0)-B.height(),Ie=W.width()+K.width()+B.outerWidth(!0)-B.width(),je=V.outerHeight(!0),tt=V.outerWidth(!0);var Ne=ze(L.get("initialWidth"),"x"),be=ze(L.get("initialHeight"),"y"),He=L.get("maxWidth"),Je=L.get("maxHeight");L.w=Math.max((He!==!1?Math.min(Ne,ze(He,"x")):Ne)-tt-Ie,0),L.h=Math.max((Je!==!1?Math.min(be,ze(Je,"y")):be)-je-pe,0),V.css({width:"",height:L.h}),Be.position(),Le(h),L.get("onOpen"),U.add(ge).hide(),I.focus(),L.get("trapFocus")&&t.addEventListener&&(t.addEventListener("focus",_e,!0),Z.one(x,function(){t.removeEventListener("focus",_e,!0)})),L.get("returnFocus")&&Z.one(x,function(){r(L.el).focus()})}var Ke=parseFloat(L.get("opacity"));O.css({opacity:Ke===Ke?Ke:"",cursor:L.get("overlayClose")?"pointer":"",visibility:"visible"}).show(),L.get("closeButton")?ee.html(L.get("close")).appendTo(B):ee.appendTo("<div/>"),fn()}}function Bt(){I||(De=!1,N=r(e),I=Re(J).attr({id:i,class:r.support.opacity===!1?l+"IE":"",role:"dialog",tabindex:"-1"}).hide(),O=Re(J,"Overlay").hide(),ce=r([Re(J,"LoadingOverlay")[0],Re(J,"LoadingGraphic")[0]]),R=Re(J,"Wrapper"),B=Re(J,"Content").append(ge=Re(J,"Title"),p=Re(J,"Current"),se=r('<button type="button"/>').attr({id:l+"Previous"}),de=r('<button type="button"/>').attr({id:l+"Next"}),ne=r('<button type="button"/>').attr({id:l+"Slideshow"}),ce),ee=r('<button type="button"/>').attr({id:l+"Close"}),R.append(Re(J).append(Re(J,"TopLeft"),z=Re(J,"TopCenter"),Re(J,"TopRight")),Re(J,!1,"clear:left").append(W=Re(J,"MiddleLeft"),B,K=Re(J,"MiddleRight")),Re(J,!1,"clear:left").append(Re(J,"BottomLeft"),F=Re(J,"BottomCenter"),Re(J,"BottomRight"))).find("div div").css({float:"left"}),G=Re(J,!1,"position:absolute; width:9999px; visibility:hidden; display:none; max-width:none;"),U=de.add(se).add(p).add(ne)),t.body&&!I.parent().length&&r(t.body).append(O,I.append(R,G))}function Rt(){function we(Ae){Ae.which>1||Ae.shiftKey||Ae.altKey||Ae.metaKey||Ae.ctrlKey||(Ae.preventDefault(),ct(this))}return I?(De||(De=!0,de.click(function(){Be.next()}),se.click(function(){Be.prev()}),ee.click(function(){Be.close()}),O.click(function(){L.get("overlayClose")&&Be.close()}),r(t).bind("keydown."+l,function(Ae){var Ne=Ae.keyCode;Ye&&L.get("escKey")&&Ne===27&&(Ae.preventDefault(),Be.close()),Ye&&L.get("arrowKey")&&$[1]&&!Ae.altKey&&(Ne===37?(Ae.preventDefault(),se.click()):Ne===39&&(Ae.preventDefault(),de.click()))}),r.isFunction(r.fn.on)?r(t).on("click."+l,"."+u,we):r("."+u).live("click."+l,we)),!0):!1}if(r[i])return;r(Bt),Be=r.fn[i]=r[i]=function(we,Ae){var Ne,be=this;return we=we||{},r.isFunction(be)&&(be=r("<a/>"),we.open=!0),be[0]&&(Bt(),Rt()&&(Ae&&(we.onComplete=Ae),be.each(function(){var He=r.data(this,i)||{};r.data(this,i,r.extend(He,we))}).addClass(u),Ne=new ot(be[0],we),Ne.get("open")&&ct(be[0]))),be},Be.position=function(we,Ae){var Ne,be=0,He=0,Je=I.offset(),Ke,dt;N.unbind("resize."+l),I.css({top:-9e4,left:-9e4}),Ke=N.scrollTop(),dt=N.scrollLeft(),L.get("fixed")?(Je.top-=Ke,Je.left-=dt,I.css({position:"fixed"})):(be=Ke,He=dt,I.css({position:"absolute"})),L.get("right")!==!1?He+=Math.max(N.width()-L.w-tt-Ie-ze(L.get("right"),"x"),0):L.get("left")!==!1?He+=ze(L.get("left"),"x"):He+=Math.round(Math.max(N.width()-L.w-tt-Ie,0)/2),L.get("bottom")!==!1?be+=Math.max(Te()-L.h-je-pe-ze(L.get("bottom"),"y"),0):L.get("top")!==!1?be+=ze(L.get("top"),"y"):be+=Math.round(Math.max(Te()-L.h-je-pe,0)/2),I.css({top:Je.top,left:Je.left,visibility:"visible"}),R[0].style.width=R[0].style.height="9999px";function Mt(){z[0].style.width=F[0].style.width=B[0].style.width=parseInt(I[0].style.width,10)-Ie+"px",B[0].style.height=W[0].style.height=K[0].style.height=parseInt(I[0].style.height,10)-pe+"px"}if(Ne={width:L.w+tt+Ie,height:L.h+je+pe,top:be,left:He},we){var sn=0;r.each(Ne,function(Et){if(Ne[Et]!==xe[Et]){sn=we;return}}),we=sn}xe=Ne,we||I.css(Ne),I.dequeue().animate(Ne,{duration:we||0,complete:function(){Mt(),kt=!1,R[0].style.width=L.w+tt+Ie+"px",R[0].style.height=L.h+je+pe+"px",L.get("reposition")&&setTimeout(function(){N.bind("resize."+l,Be.position)},1),r.isFunction(Ae)&&Ae()},step:Mt})},Be.resize=function(we){var Ae;Ye&&(we=we||{},we.width&&(L.w=ze(we.width,"x")-tt-Ie),we.innerWidth&&(L.w=ze(we.innerWidth,"x")),V.css({width:L.w}),we.height&&(L.h=ze(we.height,"y")-je-pe),we.innerHeight&&(L.h=ze(we.innerHeight,"y")),!we.innerHeight&&!we.height&&(Ae=V.scrollTop(),V.css({height:"auto"}),L.h=V.height()),V.css({height:L.h}),Ae&&V.scrollTop(Ae),Be.position(L.get("transition")==="none"?0:L.get("speed")))},Be.prep=function(we){if(!Ye)return;var Ae,Ne=L.get("transition")==="none"?0:L.get("speed");V.remove(),V=Re(J,"LoadedContent").append(we);function be(){return L.w=L.w||V.width(),L.w=L.mw&&L.mw<L.w?L.mw:L.w,L.w}function He(){return L.h=L.h||V.height(),L.h=L.mh&&L.mh<L.h?L.mh:L.h,L.h}V.hide().appendTo(G.show()).css({width:be(),overflow:L.get("scrolling")?"auto":"hidden"}).css({height:He()}).prependTo(B),G.hide(),r(ve).css({float:"none"}),Fe(L.get("className")),Ae=function(){var Je=$.length,Ke,dt;if(!Ye)return;function Mt(){r.support.opacity===!1&&I[0].style.removeAttribute("filter")}dt=function(){clearTimeout(Pt),ce.hide(),Le(b),L.get("onComplete")},ge.html(L.get("title")).show(),V.show(),Je>1?(typeof L.get("current")=="string"&&p.html(L.get("current").replace("{current}",Ve+1).replace("{total}",Je)).show(),de[L.get("loop")||Ve<Je-1?"show":"hide"]().html(L.get("next")),se[L.get("loop")||Ve?"show":"hide"]().html(L.get("previous")),lt(),L.get("preloading")&&r.each([et(-1),et(1)],function(){var sn,Et=$[this],$t=new ot(Et,r.data(Et,i)),An=$t.get("href");An&&Pe($t,An)&&(An=at($t,An),sn=t.createElement("img"),sn.src=An)})):U.hide(),L.get("iframe")?(Ke=L.get("createIframe"),L.get("scrolling")||(Ke.scrolling="no"),r(Ke).attr({src:L.get("href"),class:l+"Iframe"}).one("load",dt).appendTo(V),Z.one(P,function(){Ke.src="//about:blank"}),L.get("fastIframe")&&r(Ke).trigger("load")):dt(),L.get("transition")==="fade"?I.fadeTo(Ne,1,Mt):Mt()},L.get("transition")==="fade"?I.fadeTo(Ne,0,function(){Be.position(0,Ae)}):Be.position(Ne,Ae)};function fn(){var we,Ae,Ne=Be.prep,be,He=++Se;if(kt=!0,ve=!1,Le(P),Le(v),L.get("onLoad"),L.h=L.get("height")?ze(L.get("height"),"y")-je-pe:L.get("innerHeight")&&ze(L.get("innerHeight"),"y"),L.w=L.get("width")?ze(L.get("width"),"x")-tt-Ie:L.get("innerWidth")&&ze(L.get("innerWidth"),"x"),L.mw=L.w,L.mh=L.h,L.get("maxWidth")&&(L.mw=ze(L.get("maxWidth"),"x")-tt-Ie,L.mw=L.w&&L.w<L.mw?L.w:L.mw),L.get("maxHeight")&&(L.mh=ze(L.get("maxHeight"),"y")-je-pe,L.mh=L.h&&L.h<L.mh?L.h:L.mh),we=L.get("href"),Pt=setTimeout(function(){ce.show()},100),L.get("inline")){var Je=r(we).eq(0);be=r("<div>").hide().insertBefore(Je),Z.one(P,function(){be.replaceWith(Je)}),Ne(Je)}else L.get("iframe")?Ne(" "):L.get("html")?Ne(L.get("html")):Pe(L,we)?(we=at(L,we),ve=L.get("createImg"),r(ve).addClass(l+"Photo").bind("error."+l,function(){Ne(Re(J,"Error").html(L.get("imgError")))}).one("load",function(){He===Se&&setTimeout(function(){var Ke;L.get("retinaImage")&&e.devicePixelRatio>1&&(ve.height=ve.height/e.devicePixelRatio,ve.width=ve.width/e.devicePixelRatio),L.get("scalePhotos")&&(Ae=function(){ve.height-=ve.height*Ke,ve.width-=ve.width*Ke},L.mw&&ve.width>L.mw&&(Ke=(ve.width-L.mw)/ve.width,Ae()),L.mh&&ve.height>L.mh&&(Ke=(ve.height-L.mh)/ve.height,Ae())),L.h&&(ve.style.marginTop=Math.max(L.mh-ve.height,0)/2+"px"),$[1]&&(L.get("loop")||$[Ve+1])&&(ve.style.cursor="pointer",r(ve).bind("click."+l,function(){Be.next()})),ve.style.width=ve.width+"px",ve.style.height=ve.height+"px",Ne(ve)},1)}),ve.src=we):we&&G.load(we,L.get("data"),function(Ke,dt){He===Se&&Ne(dt==="error"?Re(J,"Error").html(L.get("xhrError")):r(this).contents())})}Be.next=function(){!kt&&$[1]&&(L.get("loop")||$[Ve+1])&&(Ve=et(1),ct($[Ve]))},Be.prev=function(){!kt&&$[1]&&(L.get("loop")||Ve)&&(Ve=et(-1),ct($[Ve]))},Be.close=function(){Ye&&!nt&&(nt=!0,Ye=!1,Le(w),L.get("onCleanup"),N.unbind("."+l),O.fadeTo(L.get("fadeOut")||0,0),I.stop().fadeTo(L.get("fadeOut")||0,0,function(){I.hide(),O.hide(),Le(P),V.remove(),setTimeout(function(){nt=!1,Le(x),L.get("onClosed")},1)}))},Be.remove=function(){I&&(I.stop(),r[i].close(),I.stop(!1,!0).remove(),O.remove(),nt=!1,I=null,r("."+u).removeData(i).removeClass(u),r(t).unbind("click."+l).unbind("keydown."+l))},Be.element=function(){return r(L.el)},Be.settings=n})(jQuery,document,window);var js={exports:{}},Va;function Hd(){return Va||(Va=1,(function(r,t){(function(e){r.exports=e()})((function(){var e={};Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0,e.default=function(o){return!(!o||!o.Window)&&o instanceof o.Window};var n={};Object.defineProperty(n,"__esModule",{value:!0}),n.getWindow=function(o){return(0,e.default)(o)?o:(o.ownerDocument||o).defaultView||l.window},n.init=u,n.window=n.realWindow=void 0;var i=void 0;n.realWindow=i;var l=void 0;function u(o){n.realWindow=i=o;var a=o.document.createTextNode("");a.ownerDocument!==o.document&&typeof o.wrap=="function"&&o.wrap(a)===a&&(o=o.wrap(o)),n.window=l=o}n.window=l,typeof window<"u"&&window&&u(window);var h={};function v(o){return v=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(a){return typeof a}:function(a){return a&&typeof Symbol=="function"&&a.constructor===Symbol&&a!==Symbol.prototype?"symbol":typeof a},v(o)}Object.defineProperty(h,"__esModule",{value:!0}),h.default=void 0;var b=function(o){return!!o&&v(o)==="object"},w=function(o){return typeof o=="function"},x={window:function(o){return o===n.window||(0,e.default)(o)},docFrag:function(o){return b(o)&&o.nodeType===11},object:b,func:w,number:function(o){return typeof o=="number"},bool:function(o){return typeof o=="boolean"},string:function(o){return typeof o=="string"},element:function(o){if(!o||v(o)!=="object")return!1;var a=n.getWindow(o)||n.window;return/object|function/.test(typeof Element>"u"?"undefined":v(Element))?o instanceof Element||o instanceof a.Element:o.nodeType===1&&typeof o.nodeName=="string"},plainObject:function(o){return b(o)&&!!o.constructor&&/function Object\b/.test(o.constructor.toString())},array:function(o){return b(o)&&o.length!==void 0&&w(o.splice)}};h.default=x;var P={};function O(o){var a=o.interaction;if(a.prepared.name==="drag"){var c=a.prepared.axis;c==="x"?(a.coords.cur.page.y=a.coords.start.page.y,a.coords.cur.client.y=a.coords.start.client.y,a.coords.velocity.client.y=0,a.coords.velocity.page.y=0):c==="y"&&(a.coords.cur.page.x=a.coords.start.page.x,a.coords.cur.client.x=a.coords.start.client.x,a.coords.velocity.client.x=0,a.coords.velocity.page.x=0)}}function I(o){var a=o.iEvent,c=o.interaction;if(c.prepared.name==="drag"){var d=c.prepared.axis;if(d==="x"||d==="y"){var m=d==="x"?"y":"x";a.page[m]=c.coords.start.page[m],a.client[m]=c.coords.start.client[m],a.delta[m]=0}}}Object.defineProperty(P,"__esModule",{value:!0}),P.default=void 0;var R={id:"actions/drag",install:function(o){var a=o.actions,c=o.Interactable,d=o.defaults;c.prototype.draggable=R.draggable,a.map.drag=R,a.methodDict.drag="draggable",d.actions.drag=R.defaults},listeners:{"interactions:before-action-move":O,"interactions:action-resume":O,"interactions:action-move":I,"auto-start:check":function(o){var a=o.interaction,c=o.interactable,d=o.buttons,m=c.options.drag;if(m&&m.enabled&&(!a.pointerIsDown||!/mouse|pointer/.test(a.pointerType)||(d&c.options.drag.mouseButtons)!=0))return o.action={name:"drag",axis:m.lockAxis==="start"?m.startAxis:m.lockAxis},!1}},draggable:function(o){return h.default.object(o)?(this.options.drag.enabled=o.enabled!==!1,this.setPerAction("drag",o),this.setOnEvents("drag",o),/^(xy|x|y|start)$/.test(o.lockAxis)&&(this.options.drag.lockAxis=o.lockAxis),/^(xy|x|y)$/.test(o.startAxis)&&(this.options.drag.startAxis=o.startAxis),this):h.default.bool(o)?(this.options.drag.enabled=o,this):this.options.drag},beforeMove:O,move:I,defaults:{startAxis:"xy",lockAxis:"xy"},getCursor:function(){return"move"}},B=R;P.default=B;var z={};Object.defineProperty(z,"__esModule",{value:!0}),z.default=void 0;var W={init:function(o){var a=o;W.document=a.document,W.DocumentFragment=a.DocumentFragment||K,W.SVGElement=a.SVGElement||K,W.SVGSVGElement=a.SVGSVGElement||K,W.SVGElementInstance=a.SVGElementInstance||K,W.Element=a.Element||K,W.HTMLElement=a.HTMLElement||W.Element,W.Event=a.Event,W.Touch=a.Touch||K,W.PointerEvent=a.PointerEvent||a.MSPointerEvent},document:null,DocumentFragment:null,SVGElement:null,SVGSVGElement:null,SVGElementInstance:null,Element:null,HTMLElement:null,Event:null,Touch:null,PointerEvent:null};function K(){}var F=W;z.default=F;var $={};Object.defineProperty($,"__esModule",{value:!0}),$.default=void 0;var N={init:function(o){var a=z.default.Element,c=o.navigator||{};N.supportsTouch="ontouchstart"in o||h.default.func(o.DocumentTouch)&&z.default.document instanceof o.DocumentTouch,N.supportsPointerEvent=c.pointerEnabled!==!1&&!!z.default.PointerEvent,N.isIOS=/iP(hone|od|ad)/.test(c.platform),N.isIOS7=/iP(hone|od|ad)/.test(c.platform)&&/OS 7[^\d]/.test(c.appVersion),N.isIe9=/MSIE 9/.test(c.userAgent),N.isOperaMobile=c.appName==="Opera"&&N.supportsTouch&&/Presto/.test(c.userAgent),N.prefixedMatchesSelector="matches"in a.prototype?"matches":"webkitMatchesSelector"in a.prototype?"webkitMatchesSelector":"mozMatchesSelector"in a.prototype?"mozMatchesSelector":"oMatchesSelector"in a.prototype?"oMatchesSelector":"msMatchesSelector",N.pEventTypes=N.supportsPointerEvent?z.default.PointerEvent===o.MSPointerEvent?{up:"MSPointerUp",down:"MSPointerDown",over:"mouseover",out:"mouseout",move:"MSPointerMove",cancel:"MSPointerCancel"}:{up:"pointerup",down:"pointerdown",over:"pointerover",out:"pointerout",move:"pointermove",cancel:"pointercancel"}:null,N.wheelEvent=z.default.document&&"onmousewheel"in z.default.document?"mousewheel":"wheel"},supportsTouch:null,supportsPointerEvent:null,isIOS7:null,isIOS:null,isIe9:null,isOperaMobile:null,prefixedMatchesSelector:null,pEventTypes:null,wheelEvent:null},V=N;$.default=V;var G={};function ce(o){var a=o.parentNode;if(h.default.docFrag(a)){for(;(a=a.host)&&h.default.docFrag(a););return a}return a}function ge(o,a){return n.window!==n.realWindow&&(a=a.replace(/\/deep\//g," ")),o[$.default.prefixedMatchesSelector](a)}Object.defineProperty(G,"__esModule",{value:!0}),G.closest=function(o,a){for(;h.default.element(o);){if(ge(o,a))return o;o=ce(o)}return null},G.getActualElement=function(o){return o.correspondingUseElement||o},G.getElementClientRect=se,G.getElementRect=function(o){var a=se(o);if(!$.default.isIOS7&&a){var c=de(n.getWindow(o));a.left+=c.x,a.right+=c.x,a.top+=c.y,a.bottom+=c.y}return a},G.getPath=function(o){for(var a=[];o;)a.push(o),o=ce(o);return a},G.getScrollXY=de,G.indexOfDeepestElement=function(o){for(var a,c=[],d=0;d<o.length;d++){var m=o[d],k=o[a];if(m&&d!==a)if(k){var E=p(m),S=p(k);if(E!==m.ownerDocument)if(S!==m.ownerDocument)if(E!==S){c=c.length?c:ne(k);var _=void 0;if(k instanceof z.default.HTMLElement&&m instanceof z.default.SVGElement&&!(m instanceof z.default.SVGSVGElement)){if(m===S)continue;_=m.ownerSVGElement}else _=m;for(var j=ne(_,k.ownerDocument),D=0;j[D]&&j[D]===c[D];)D++;var Y=[j[D-1],j[D],c[D]];if(Y[0])for(var ae=Y[0].lastChild;ae;){if(ae===Y[1]){a=d,c=j;break}if(ae===Y[2])break;ae=ae.previousSibling}}else fe=m,ie=k,(parseInt(n.getWindow(fe).getComputedStyle(fe).zIndex,10)||0)>=(parseInt(n.getWindow(ie).getComputedStyle(ie).zIndex,10)||0)&&(a=d);else a=d}else a=d}var fe,ie;return a},G.matchesSelector=ge,G.matchesUpTo=function(o,a,c){for(;h.default.element(o);){if(ge(o,a))return!0;if((o=ce(o))===c)return ge(o,a)}return!1},G.nodeContains=function(o,a){if(o.contains)return o.contains(a);for(;a;){if(a===o)return!0;a=a.parentNode}return!1},G.parentNode=ce,G.trySelector=function(o){return!!h.default.string(o)&&(z.default.document.querySelector(o),!0)};var p=function(o){return o.parentNode||o.host};function ne(o,a){for(var c,d=[],m=o;(c=p(m))&&m!==a&&c!==m.ownerDocument;)d.unshift(m),m=c;return d}function de(o){return{x:(o=o||n.window).scrollX||o.document.documentElement.scrollLeft,y:o.scrollY||o.document.documentElement.scrollTop}}function se(o){var a=o instanceof z.default.SVGElement?o.getBoundingClientRect():o.getClientRects()[0];return a&&{left:a.left,right:a.right,top:a.top,bottom:a.bottom,width:a.width||a.right-a.left,height:a.height||a.bottom-a.top}}var ee={};Object.defineProperty(ee,"__esModule",{value:!0}),ee.default=function(o,a){for(var c in a)o[c]=a[c];return o};var U={};function Z(o,a){(a==null||a>o.length)&&(a=o.length);for(var c=0,d=Array(a);c<a;c++)d[c]=o[c];return d}function L(o,a,c){return o==="parent"?(0,G.parentNode)(c):o==="self"?a.getRect(c):(0,G.closest)(c,o)}Object.defineProperty(U,"__esModule",{value:!0}),U.addEdges=function(o,a,c){o.left&&(a.left+=c.x),o.right&&(a.right+=c.x),o.top&&(a.top+=c.y),o.bottom&&(a.bottom+=c.y),a.width=a.right-a.left,a.height=a.bottom-a.top},U.getStringOptionResult=L,U.rectToXY=function(o){return o&&{x:"x"in o?o.x:o.left,y:"y"in o?o.y:o.top}},U.resolveRectLike=function(o,a,c,d){var m,k=o;return h.default.string(k)?k=L(k,a,c):h.default.func(k)&&(k=k.apply(void 0,(function(E){if(Array.isArray(E))return Z(E)})(m=d)||(function(E){if(typeof Symbol<"u"&&E[Symbol.iterator]!=null||E["@@iterator"]!=null)return Array.from(E)})(m)||(function(E,S){if(E){if(typeof E=="string")return Z(E,S);var _=Object.prototype.toString.call(E).slice(8,-1);return _==="Object"&&E.constructor&&(_=E.constructor.name),_==="Map"||_==="Set"?Array.from(E):_==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(_)?Z(E,S):void 0}})(m)||(function(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)})())),h.default.element(k)&&(k=(0,G.getElementRect)(k)),k},U.tlbrToXywh=function(o){return!o||"x"in o&&"y"in o||((o=(0,ee.default)({},o)).x=o.left||0,o.y=o.top||0,o.width=o.width||(o.right||0)-o.x,o.height=o.height||(o.bottom||0)-o.y),o},U.xywhToTlbr=function(o){return!o||"left"in o&&"top"in o||((o=(0,ee.default)({},o)).left=o.x||0,o.top=o.y||0,o.right=o.right||o.left+o.width,o.bottom=o.bottom||o.top+o.height),o};var pe={};Object.defineProperty(pe,"__esModule",{value:!0}),pe.default=function(o,a,c){var d=o.options[c],m=d&&d.origin||o.options.origin,k=(0,U.resolveRectLike)(m,o,a,[o&&a]);return(0,U.rectToXY)(k)||{x:0,y:0}};var Ie={};function je(o){return o.trim().split(/ +/)}Object.defineProperty(Ie,"__esModule",{value:!0}),Ie.default=function o(a,c,d){if(d=d||{},h.default.string(a)&&a.search(" ")!==-1&&(a=je(a)),h.default.array(a))return a.reduce((function(_,j){return(0,ee.default)(_,o(j,c,d))}),d);if(h.default.object(a)&&(c=a,a=""),h.default.func(c))d[a]=d[a]||[],d[a].push(c);else if(h.default.array(c))for(var m=0;m<c.length;m++){var k;k=c[m],o(a,k,d)}else if(h.default.object(c))for(var E in c){var S=je(E).map((function(_){return"".concat(a).concat(_)}));o(S,c[E],d)}return d};var tt={};Object.defineProperty(tt,"__esModule",{value:!0}),tt.default=void 0,tt.default=function(o,a){return Math.sqrt(o*o+a*a)};var Ve={};Object.defineProperty(Ve,"__esModule",{value:!0}),Ve.default=function(o,a){o.__set||(o.__set={});var c=function(m){typeof o[m]!="function"&&m!=="__set"&&Object.defineProperty(o,m,{get:function(){return m in o.__set?o.__set[m]:o.__set[m]=a[m]},set:function(k){o.__set[m]=k},configurable:!0})};for(var d in a)c(d);return o};var ve={};function Ye(o){return o instanceof z.default.Event||o instanceof z.default.Touch}function kt(o,a,c){return o=o||"page",(c=c||{}).x=a[o+"X"],c.y=a[o+"Y"],c}function nt(o,a){return a=a||{x:0,y:0},$.default.isOperaMobile&&Ye(o)?(kt("screen",o,a),a.x+=window.scrollX,a.y+=window.scrollY):kt("page",o,a),a}function Pt(o,a){return a=a||{},$.default.isOperaMobile&&Ye(o)?kt("screen",o,a):kt("client",o,a),a}function Be(o){var a=[];return h.default.array(o)?(a[0]=o[0],a[1]=o[1]):o.type==="touchend"?o.touches.length===1?(a[0]=o.touches[0],a[1]=o.changedTouches[0]):o.touches.length===0&&(a[0]=o.changedTouches[0],a[1]=o.changedTouches[1]):(a[0]=o.touches[0],a[1]=o.touches[1]),a}function J(o){for(var a={pageX:0,pageY:0,clientX:0,clientY:0,screenX:0,screenY:0},c=0;c<o.length;c++){var d=o[c];for(var m in a)a[m]+=d[m]}for(var k in a)a[k]/=o.length;return a}Object.defineProperty(ve,"__esModule",{value:!0}),ve.coordsToEvent=function(o){return{coords:o,get page(){return this.coords.page},get client(){return this.coords.client},get timeStamp(){return this.coords.timeStamp},get pageX(){return this.coords.page.x},get pageY(){return this.coords.page.y},get clientX(){return this.coords.client.x},get clientY(){return this.coords.client.y},get pointerId(){return this.coords.pointerId},get target(){return this.coords.target},get type(){return this.coords.type},get pointerType(){return this.coords.pointerType},get buttons(){return this.coords.buttons},preventDefault:function(){}}},ve.copyCoords=function(o,a){o.page=o.page||{},o.page.x=a.page.x,o.page.y=a.page.y,o.client=o.client||{},o.client.x=a.client.x,o.client.y=a.client.y,o.timeStamp=a.timeStamp},ve.getClientXY=Pt,ve.getEventTargets=function(o){var a=h.default.func(o.composedPath)?o.composedPath():o.path;return[G.getActualElement(a?a[0]:o.target),G.getActualElement(o.currentTarget)]},ve.getPageXY=nt,ve.getPointerId=function(o){return h.default.number(o.pointerId)?o.pointerId:o.identifier},ve.getPointerType=function(o){return h.default.string(o.pointerType)?o.pointerType:h.default.number(o.pointerType)?[void 0,void 0,"touch","pen","mouse"][o.pointerType]:/touch/.test(o.type||"")||o instanceof z.default.Touch?"touch":"mouse"},ve.getTouchPair=Be,ve.getXY=kt,ve.isNativePointer=Ye,ve.newCoords=function(){return{page:{x:0,y:0},client:{x:0,y:0},timeStamp:0}},ve.pointerAverage=J,Object.defineProperty(ve,"pointerExtend",{enumerable:!0,get:function(){return Ve.default}}),ve.setCoordDeltas=function(o,a,c){o.page.x=c.page.x-a.page.x,o.page.y=c.page.y-a.page.y,o.client.x=c.client.x-a.client.x,o.client.y=c.client.y-a.client.y,o.timeStamp=c.timeStamp-a.timeStamp},ve.setCoordVelocity=function(o,a){var c=Math.max(a.timeStamp/1e3,.001);o.page.x=a.page.x/c,o.page.y=a.page.y/c,o.client.x=a.client.x/c,o.client.y=a.client.y/c,o.timeStamp=c},ve.setCoords=function(o,a,c){var d=a.length>1?J(a):a[0];nt(d,o.page),Pt(d,o.client),o.timeStamp=c},ve.setZeroCoords=function(o){o.page.x=0,o.page.y=0,o.client.x=0,o.client.y=0},ve.touchAngle=function(o,a){var c=a+"X",d=a+"Y",m=Be(o),k=m[1][c]-m[0][c],E=m[1][d]-m[0][d];return 180*Math.atan2(E,k)/Math.PI},ve.touchBBox=function(o){if(!o.length)return null;var a=Be(o),c=Math.min(a[0].pageX,a[1].pageX),d=Math.min(a[0].pageY,a[1].pageY),m=Math.max(a[0].pageX,a[1].pageX),k=Math.max(a[0].pageY,a[1].pageY);return{x:c,y:d,left:c,top:d,right:m,bottom:k,width:m-c,height:k-d}},ve.touchDistance=function(o,a){var c=a+"X",d=a+"Y",m=Be(o),k=m[0][c]-m[1][c],E=m[0][d]-m[1][d];return(0,tt.default)(k,E)};var Se={};function xe(o,a){for(var c=0;c<a.length;c++){var d=a[c];d.enumerable=d.enumerable||!1,d.configurable=!0,"value"in d&&(d.writable=!0),Object.defineProperty(o,d.key,d)}}function De(o,a,c){return a in o?Object.defineProperty(o,a,{value:c,enumerable:!0,configurable:!0,writable:!0}):o[a]=c,o}Object.defineProperty(Se,"__esModule",{value:!0}),Se.BaseEvent=void 0;var Re=(function(){function o(d){(function(m,k){if(!(m instanceof k))throw new TypeError("Cannot call a class as a function")})(this,o),De(this,"immediatePropagationStopped",!1),De(this,"propagationStopped",!1),this._interaction=d}var a,c;return a=o,(c=[{key:"preventDefault",value:function(){}},{key:"stopPropagation",value:function(){this.propagationStopped=!0}},{key:"stopImmediatePropagation",value:function(){this.immediatePropagationStopped=this.propagationStopped=!0}}])&&xe(a.prototype,c),Object.defineProperty(a,"prototype",{writable:!1}),o})();Se.BaseEvent=Re,Object.defineProperty(Re.prototype,"interaction",{get:function(){return this._interaction._proxy},set:function(){}});var Te={};Object.defineProperty(Te,"__esModule",{value:!0}),Te.remove=Te.merge=Te.from=Te.findIndex=Te.find=Te.contains=void 0,Te.contains=function(o,a){return o.indexOf(a)!==-1},Te.remove=function(o,a){return o.splice(o.indexOf(a),1)};var ot=function(o,a){for(var c=0;c<a.length;c++){var d=a[c];o.push(d)}return o};Te.merge=ot,Te.from=function(o){return ot([],o)};var et=function(o,a){for(var c=0;c<o.length;c++)if(a(o[c],c,o))return c;return-1};Te.findIndex=et,Te.find=function(o,a){return o[et(o,a)]};var ze={};function Pe(o){return Pe=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(a){return typeof a}:function(a){return a&&typeof Symbol=="function"&&a.constructor===Symbol&&a!==Symbol.prototype?"symbol":typeof a},Pe(o)}function at(o,a){for(var c=0;c<a.length;c++){var d=a[c];d.enumerable=d.enumerable||!1,d.configurable=!0,"value"in d&&(d.writable=!0),Object.defineProperty(o,d.key,d)}}function _e(o,a){return _e=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(c,d){return c.__proto__=d,c},_e(o,a)}function Fe(o,a){if(a&&(Pe(a)==="object"||typeof a=="function"))return a;if(a!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return Ue(o)}function Ue(o){if(o===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return o}function Le(o){return Le=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(a){return a.__proto__||Object.getPrototypeOf(a)},Le(o)}function lt(o,a,c){return a in o?Object.defineProperty(o,a,{value:c,enumerable:!0,configurable:!0,writable:!0}):o[a]=c,o}Object.defineProperty(ze,"__esModule",{value:!0}),ze.DropEvent=void 0;var ct=(function(o){(function(S,_){if(typeof _!="function"&&_!==null)throw new TypeError("Super expression must either be null or a function");S.prototype=Object.create(_&&_.prototype,{constructor:{value:S,writable:!0,configurable:!0}}),Object.defineProperty(S,"prototype",{writable:!1}),_&&_e(S,_)})(E,o);var a,c,d,m,k=(d=E,m=(function(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch{return!1}})(),function(){var S,_=Le(d);if(m){var j=Le(this).constructor;S=Reflect.construct(_,arguments,j)}else S=_.apply(this,arguments);return Fe(this,S)});function E(S,_,j){var D;(function(ie,Oe){if(!(ie instanceof Oe))throw new TypeError("Cannot call a class as a function")})(this,E),lt(Ue(D=k.call(this,_._interaction)),"dropzone",void 0),lt(Ue(D),"dragEvent",void 0),lt(Ue(D),"relatedTarget",void 0),lt(Ue(D),"draggable",void 0),lt(Ue(D),"propagationStopped",!1),lt(Ue(D),"immediatePropagationStopped",!1);var Y=j==="dragleave"?S.prev:S.cur,ae=Y.element,fe=Y.dropzone;return D.type=j,D.target=ae,D.currentTarget=ae,D.dropzone=fe,D.dragEvent=_,D.relatedTarget=_.target,D.draggable=_.interactable,D.timeStamp=_.timeStamp,D}return a=E,(c=[{key:"reject",value:function(){var S=this,_=this._interaction.dropState;if(this.type==="dropactivate"||this.dropzone&&_.cur.dropzone===this.dropzone&&_.cur.element===this.target)if(_.prev.dropzone=this.dropzone,_.prev.element=this.target,_.rejected=!0,_.events.enter=null,this.stopImmediatePropagation(),this.type==="dropactivate"){var j=_.activeDrops,D=Te.findIndex(j,(function(ae){var fe=ae.dropzone,ie=ae.element;return fe===S.dropzone&&ie===S.target}));_.activeDrops.splice(D,1);var Y=new E(_,this.dragEvent,"dropdeactivate");Y.dropzone=this.dropzone,Y.target=this.target,this.dropzone.fire(Y)}else this.dropzone.fire(new E(_,this.dragEvent,"dragleave"))}},{key:"preventDefault",value:function(){}},{key:"stopPropagation",value:function(){this.propagationStopped=!0}},{key:"stopImmediatePropagation",value:function(){this.immediatePropagationStopped=this.propagationStopped=!0}}])&&at(a.prototype,c),Object.defineProperty(a,"prototype",{writable:!1}),E})(Se.BaseEvent);ze.DropEvent=ct;var Bt={};function Rt(o,a){for(var c=0;c<o.slice().length;c++){var d=o.slice()[c],m=d.dropzone,k=d.element;a.dropzone=m,a.target=k,m.fire(a),a.propagationStopped=a.immediatePropagationStopped=!1}}function fn(o,a){for(var c=(function(k,E){for(var S=k.interactables,_=[],j=0;j<S.list.length;j++){var D=S.list[j];if(D.options.drop.enabled){var Y=D.options.drop.accept;if(!(h.default.element(Y)&&Y!==E||h.default.string(Y)&&!G.matchesSelector(E,Y)||h.default.func(Y)&&!Y({dropzone:D,draggableElement:E})))for(var ae=h.default.string(D.target)?D._context.querySelectorAll(D.target):h.default.array(D.target)?D.target:[D.target],fe=0;fe<ae.length;fe++){var ie=ae[fe];ie!==E&&_.push({dropzone:D,element:ie,rect:D.getRect(ie)})}}}return _})(o,a),d=0;d<c.length;d++){var m=c[d];m.rect=m.dropzone.getRect(m.element)}return c}function we(o,a,c){for(var d=o.dropState,m=o.interactable,k=o.element,E=[],S=0;S<d.activeDrops.length;S++){var _=d.activeDrops[S],j=_.dropzone,D=_.element,Y=_.rect;E.push(j.dropCheck(a,c,m,k,D,Y)?D:null)}var ae=G.indexOfDeepestElement(E);return d.activeDrops[ae]||null}function Ae(o,a,c){var d=o.dropState,m={enter:null,leave:null,activate:null,deactivate:null,move:null,drop:null};return c.type==="dragstart"&&(m.activate=new ze.DropEvent(d,c,"dropactivate"),m.activate.target=null,m.activate.dropzone=null),c.type==="dragend"&&(m.deactivate=new ze.DropEvent(d,c,"dropdeactivate"),m.deactivate.target=null,m.deactivate.dropzone=null),d.rejected||(d.cur.element!==d.prev.element&&(d.prev.dropzone&&(m.leave=new ze.DropEvent(d,c,"dragleave"),c.dragLeave=m.leave.target=d.prev.element,c.prevDropzone=m.leave.dropzone=d.prev.dropzone),d.cur.dropzone&&(m.enter=new ze.DropEvent(d,c,"dragenter"),c.dragEnter=d.cur.element,c.dropzone=d.cur.dropzone)),c.type==="dragend"&&d.cur.dropzone&&(m.drop=new ze.DropEvent(d,c,"drop"),c.dropzone=d.cur.dropzone,c.relatedTarget=d.cur.element),c.type==="dragmove"&&d.cur.dropzone&&(m.move=new ze.DropEvent(d,c,"dropmove"),m.move.dragmove=c,c.dropzone=d.cur.dropzone)),m}function Ne(o,a){var c=o.dropState,d=c.activeDrops,m=c.cur,k=c.prev;a.leave&&k.dropzone.fire(a.leave),a.enter&&m.dropzone.fire(a.enter),a.move&&m.dropzone.fire(a.move),a.drop&&m.dropzone.fire(a.drop),a.deactivate&&Rt(d,a.deactivate),c.prev.dropzone=m.dropzone,c.prev.element=m.element}function be(o,a){var c=o.interaction,d=o.iEvent,m=o.event;if(d.type==="dragmove"||d.type==="dragend"){var k=c.dropState;a.dynamicDrop&&(k.activeDrops=fn(a,c.element));var E=d,S=we(c,E,m);k.rejected=k.rejected&&!!S&&S.dropzone===k.cur.dropzone&&S.element===k.cur.element,k.cur.dropzone=S&&S.dropzone,k.cur.element=S&&S.element,k.events=Ae(c,0,E)}}Object.defineProperty(Bt,"__esModule",{value:!0}),Bt.default=void 0;var He={id:"actions/drop",install:function(o){var a=o.actions,c=o.interactStatic,d=o.Interactable,m=o.defaults;o.usePlugin(P.default),d.prototype.dropzone=function(k){return(function(E,S){if(h.default.object(S)){if(E.options.drop.enabled=S.enabled!==!1,S.listeners){var _=(0,Ie.default)(S.listeners),j=Object.keys(_).reduce((function(D,Y){return D[/^(enter|leave)/.test(Y)?"drag".concat(Y):/^(activate|deactivate|move)/.test(Y)?"drop".concat(Y):Y]=_[Y],D}),{});E.off(E.options.drop.listeners),E.on(j),E.options.drop.listeners=j}return h.default.func(S.ondrop)&&E.on("drop",S.ondrop),h.default.func(S.ondropactivate)&&E.on("dropactivate",S.ondropactivate),h.default.func(S.ondropdeactivate)&&E.on("dropdeactivate",S.ondropdeactivate),h.default.func(S.ondragenter)&&E.on("dragenter",S.ondragenter),h.default.func(S.ondragleave)&&E.on("dragleave",S.ondragleave),h.default.func(S.ondropmove)&&E.on("dropmove",S.ondropmove),/^(pointer|center)$/.test(S.overlap)?E.options.drop.overlap=S.overlap:h.default.number(S.overlap)&&(E.options.drop.overlap=Math.max(Math.min(1,S.overlap),0)),"accept"in S&&(E.options.drop.accept=S.accept),"checker"in S&&(E.options.drop.checker=S.checker),E}return h.default.bool(S)?(E.options.drop.enabled=S,E):E.options.drop})(this,k)},d.prototype.dropCheck=function(k,E,S,_,j,D){return(function(Y,ae,fe,ie,Oe,We,Me){var Qe=!1;if(!(Me=Me||Y.getRect(We)))return!!Y.options.drop.checker&&Y.options.drop.checker(ae,fe,Qe,Y,We,ie,Oe);var st=Y.options.drop.overlap;if(st==="pointer"){var _t=(0,pe.default)(ie,Oe,"drag"),jt=ve.getPageXY(ae);jt.x+=_t.x,jt.y+=_t.y;var Xt=jt.x>Me.left&&jt.x<Me.right,At=jt.y>Me.top&&jt.y<Me.bottom;Qe=Xt&&At}var Wt=ie.getRect(Oe);if(Wt&&st==="center"){var Xn=Wt.left+Wt.width/2,kr=Wt.top+Wt.height/2;Qe=Xn>=Me.left&&Xn<=Me.right&&kr>=Me.top&&kr<=Me.bottom}return Wt&&h.default.number(st)&&(Qe=Math.max(0,Math.min(Me.right,Wt.right)-Math.max(Me.left,Wt.left))*Math.max(0,Math.min(Me.bottom,Wt.bottom)-Math.max(Me.top,Wt.top))/(Wt.width*Wt.height)>=st),Y.options.drop.checker&&(Qe=Y.options.drop.checker(ae,fe,Qe,Y,We,ie,Oe)),Qe})(this,k,E,S,_,j,D)},c.dynamicDrop=function(k){return h.default.bool(k)?(o.dynamicDrop=k,c):o.dynamicDrop},(0,ee.default)(a.phaselessTypes,{dragenter:!0,dragleave:!0,dropactivate:!0,dropdeactivate:!0,dropmove:!0,drop:!0}),a.methodDict.drop="dropzone",o.dynamicDrop=!1,m.actions.drop=He.defaults},listeners:{"interactions:before-action-start":function(o){var a=o.interaction;a.prepared.name==="drag"&&(a.dropState={cur:{dropzone:null,element:null},prev:{dropzone:null,element:null},rejected:null,events:null,activeDrops:[]})},"interactions:after-action-start":function(o,a){var c=o.interaction,d=(o.event,o.iEvent);if(c.prepared.name==="drag"){var m=c.dropState;m.activeDrops=null,m.events=null,m.activeDrops=fn(a,c.element),m.events=Ae(c,0,d),m.events.activate&&(Rt(m.activeDrops,m.events.activate),a.fire("actions/drop:start",{interaction:c,dragEvent:d}))}},"interactions:action-move":be,"interactions:after-action-move":function(o,a){var c=o.interaction,d=o.iEvent;c.prepared.name==="drag"&&(Ne(c,c.dropState.events),a.fire("actions/drop:move",{interaction:c,dragEvent:d}),c.dropState.events={})},"interactions:action-end":function(o,a){if(o.interaction.prepared.name==="drag"){var c=o.interaction,d=o.iEvent;be(o,a),Ne(c,c.dropState.events),a.fire("actions/drop:end",{interaction:c,dragEvent:d})}},"interactions:stop":function(o){var a=o.interaction;if(a.prepared.name==="drag"){var c=a.dropState;c&&(c.activeDrops=null,c.events=null,c.cur.dropzone=null,c.cur.element=null,c.prev.dropzone=null,c.prev.element=null,c.rejected=!1)}}},getActiveDrops:fn,getDrop:we,getDropEvents:Ae,fireDropEvents:Ne,defaults:{enabled:!1,accept:null,overlap:"pointer"}},Je=He;Bt.default=Je;var Ke={};function dt(o){var a=o.interaction,c=o.iEvent,d=o.phase;if(a.prepared.name==="gesture"){var m=a.pointers.map((function(j){return j.pointer})),k=d==="start",E=d==="end",S=a.interactable.options.deltaSource;if(c.touches=[m[0],m[1]],k)c.distance=ve.touchDistance(m,S),c.box=ve.touchBBox(m),c.scale=1,c.ds=0,c.angle=ve.touchAngle(m,S),c.da=0,a.gesture.startDistance=c.distance,a.gesture.startAngle=c.angle;else if(E){var _=a.prevEvent;c.distance=_.distance,c.box=_.box,c.scale=_.scale,c.ds=0,c.angle=_.angle,c.da=0}else c.distance=ve.touchDistance(m,S),c.box=ve.touchBBox(m),c.scale=c.distance/a.gesture.startDistance,c.angle=ve.touchAngle(m,S),c.ds=c.scale-a.gesture.scale,c.da=c.angle-a.gesture.angle;a.gesture.distance=c.distance,a.gesture.angle=c.angle,h.default.number(c.scale)&&c.scale!==1/0&&!isNaN(c.scale)&&(a.gesture.scale=c.scale)}}Object.defineProperty(Ke,"__esModule",{value:!0}),Ke.default=void 0;var Mt={id:"actions/gesture",before:["actions/drag","actions/resize"],install:function(o){var a=o.actions,c=o.Interactable,d=o.defaults;c.prototype.gesturable=function(m){return h.default.object(m)?(this.options.gesture.enabled=m.enabled!==!1,this.setPerAction("gesture",m),this.setOnEvents("gesture",m),this):h.default.bool(m)?(this.options.gesture.enabled=m,this):this.options.gesture},a.map.gesture=Mt,a.methodDict.gesture="gesturable",d.actions.gesture=Mt.defaults},listeners:{"interactions:action-start":dt,"interactions:action-move":dt,"interactions:action-end":dt,"interactions:new":function(o){o.interaction.gesture={angle:0,distance:0,scale:1,startAngle:0,startDistance:0}},"auto-start:check":function(o){if(!(o.interaction.pointers.length<2)){var a=o.interactable.options.gesture;if(a&&a.enabled)return o.action={name:"gesture"},!1}}},defaults:{},getCursor:function(){return""}},sn=Mt;Ke.default=sn;var Et={};function $t(o,a,c,d,m,k,E){if(!a)return!1;if(a===!0){var S=h.default.number(k.width)?k.width:k.right-k.left,_=h.default.number(k.height)?k.height:k.bottom-k.top;if(E=Math.min(E,Math.abs((o==="left"||o==="right"?S:_)/2)),S<0&&(o==="left"?o="right":o==="right"&&(o="left")),_<0&&(o==="top"?o="bottom":o==="bottom"&&(o="top")),o==="left"){var j=S>=0?k.left:k.right;return c.x<j+E}if(o==="top"){var D=_>=0?k.top:k.bottom;return c.y<D+E}if(o==="right")return c.x>(S>=0?k.right:k.left)-E;if(o==="bottom")return c.y>(_>=0?k.bottom:k.top)-E}return!!h.default.element(d)&&(h.default.element(a)?a===d:G.matchesUpTo(d,a,m))}function An(o){var a=o.iEvent,c=o.interaction;if(c.prepared.name==="resize"&&c.resizeAxes){var d=a;c.interactable.options.resize.square?(c.resizeAxes==="y"?d.delta.x=d.delta.y:d.delta.y=d.delta.x,d.axes="xy"):(d.axes=c.resizeAxes,c.resizeAxes==="x"?d.delta.y=0:c.resizeAxes==="y"&&(d.delta.x=0))}}Object.defineProperty(Et,"__esModule",{value:!0}),Et.default=void 0;var Mn={id:"actions/resize",before:["actions/drag"],install:function(o){var a=o.actions,c=o.browser,d=o.Interactable,m=o.defaults;Mn.cursors=(function(k){return k.isIe9?{x:"e-resize",y:"s-resize",xy:"se-resize",top:"n-resize",left:"w-resize",bottom:"s-resize",right:"e-resize",topleft:"se-resize",bottomright:"se-resize",topright:"ne-resize",bottomleft:"ne-resize"}:{x:"ew-resize",y:"ns-resize",xy:"nwse-resize",top:"ns-resize",left:"ew-resize",bottom:"ns-resize",right:"ew-resize",topleft:"nwse-resize",bottomright:"nwse-resize",topright:"nesw-resize",bottomleft:"nesw-resize"}})(c),Mn.defaultMargin=c.supportsTouch||c.supportsPointerEvent?20:10,d.prototype.resizable=function(k){return(function(E,S,_){return h.default.object(S)?(E.options.resize.enabled=S.enabled!==!1,E.setPerAction("resize",S),E.setOnEvents("resize",S),h.default.string(S.axis)&&/^x$|^y$|^xy$/.test(S.axis)?E.options.resize.axis=S.axis:S.axis===null&&(E.options.resize.axis=_.defaults.actions.resize.axis),h.default.bool(S.preserveAspectRatio)?E.options.resize.preserveAspectRatio=S.preserveAspectRatio:h.default.bool(S.square)&&(E.options.resize.square=S.square),E):h.default.bool(S)?(E.options.resize.enabled=S,E):E.options.resize})(this,k,o)},a.map.resize=Mn,a.methodDict.resize="resizable",m.actions.resize=Mn.defaults},listeners:{"interactions:new":function(o){o.interaction.resizeAxes="xy"},"interactions:action-start":function(o){(function(a){var c=a.iEvent,d=a.interaction;if(d.prepared.name==="resize"&&d.prepared.edges){var m=c,k=d.rect;d._rects={start:(0,ee.default)({},k),corrected:(0,ee.default)({},k),previous:(0,ee.default)({},k),delta:{left:0,right:0,width:0,top:0,bottom:0,height:0}},m.edges=d.prepared.edges,m.rect=d._rects.corrected,m.deltaRect=d._rects.delta}})(o),An(o)},"interactions:action-move":function(o){(function(a){var c=a.iEvent,d=a.interaction;if(d.prepared.name==="resize"&&d.prepared.edges){var m=c,k=d.interactable.options.resize.invert,E=k==="reposition"||k==="negate",S=d.rect,_=d._rects,j=_.start,D=_.corrected,Y=_.delta,ae=_.previous;if((0,ee.default)(ae,D),E){if((0,ee.default)(D,S),k==="reposition"){if(D.top>D.bottom){var fe=D.top;D.top=D.bottom,D.bottom=fe}if(D.left>D.right){var ie=D.left;D.left=D.right,D.right=ie}}}else D.top=Math.min(S.top,j.bottom),D.bottom=Math.max(S.bottom,j.top),D.left=Math.min(S.left,j.right),D.right=Math.max(S.right,j.left);for(var Oe in D.width=D.right-D.left,D.height=D.bottom-D.top,D)Y[Oe]=D[Oe]-ae[Oe];m.edges=d.prepared.edges,m.rect=D,m.deltaRect=Y}})(o),An(o)},"interactions:action-end":function(o){var a=o.iEvent,c=o.interaction;if(c.prepared.name==="resize"&&c.prepared.edges){var d=a;d.edges=c.prepared.edges,d.rect=c._rects.corrected,d.deltaRect=c._rects.delta}},"auto-start:check":function(o){var a=o.interaction,c=o.interactable,d=o.element,m=o.rect,k=o.buttons;if(m){var E=(0,ee.default)({},a.coords.cur.page),S=c.options.resize;if(S&&S.enabled&&(!a.pointerIsDown||!/mouse|pointer/.test(a.pointerType)||(k&S.mouseButtons)!=0)){if(h.default.object(S.edges)){var _={left:!1,right:!1,top:!1,bottom:!1};for(var j in _)_[j]=$t(j,S.edges[j],E,a._latestPointer.eventTarget,d,m,S.margin||Mn.defaultMargin);_.left=_.left&&!_.right,_.top=_.top&&!_.bottom,(_.left||_.right||_.top||_.bottom)&&(o.action={name:"resize",edges:_})}else{var D=S.axis!=="y"&&E.x>m.right-Mn.defaultMargin,Y=S.axis!=="x"&&E.y>m.bottom-Mn.defaultMargin;(D||Y)&&(o.action={name:"resize",axes:(D?"x":"")+(Y?"y":"")})}return!o.action&&void 0}}}},defaults:{square:!1,preserveAspectRatio:!1,axis:"xy",margin:NaN,edges:null,invert:"none"},cursors:null,getCursor:function(o){var a=o.edges,c=o.axis,d=o.name,m=Mn.cursors,k=null;if(c)k=m[d+c];else if(a){for(var E="",S=["top","bottom","left","right"],_=0;_<S.length;_++){var j=S[_];a[j]&&(E+=j)}k=m[E]}return k},defaultMargin:null},Ro=Mn;Et.default=Ro;var _r={};Object.defineProperty(_r,"__esModule",{value:!0}),_r.default=void 0;var Pr={id:"actions",install:function(o){o.usePlugin(Ke.default),o.usePlugin(Et.default),o.usePlugin(P.default),o.usePlugin(Bt.default)}};_r.default=Pr;var bn={};Object.defineProperty(bn,"__esModule",{value:!0}),bn.default=void 0;var Kn,Jn,Vr=0,fs={request:function(o){return Kn(o)},cancel:function(o){return Jn(o)},init:function(o){if(Kn=o.requestAnimationFrame,Jn=o.cancelAnimationFrame,!Kn)for(var a=["ms","moz","webkit","o"],c=0;c<a.length;c++){var d=a[c];Kn=o["".concat(d,"RequestAnimationFrame")],Jn=o["".concat(d,"CancelAnimationFrame")]||o["".concat(d,"CancelRequestAnimationFrame")]}Kn=Kn&&Kn.bind(o),Jn=Jn&&Jn.bind(o),Kn||(Kn=function(m){var k=Date.now(),E=Math.max(0,16-(k-Vr)),S=o.setTimeout((function(){m(k+E)}),E);return Vr=k+E,S},Jn=function(m){return clearTimeout(m)})}};bn.default=fs;var Qn={};Object.defineProperty(Qn,"__esModule",{value:!0}),Qn.default=void 0,Qn.getContainer=Gr,Qn.getScroll=Xr,Qn.getScrollSize=function(o){return h.default.window(o)&&(o=window.document.body),{x:o.scrollWidth,y:o.scrollHeight}},Qn.getScrollSizeDelta=function(o,a){var c=o.interaction,d=o.element,m=c&&c.interactable.options[c.prepared.name].autoScroll;if(!m||!m.enabled)return a(),{x:0,y:0};var k=Gr(m.container,c.interactable,d),E=Xr(k);a();var S=Xr(k);return{x:S.x-E.x,y:S.y-E.y}};var pt={defaults:{enabled:!1,margin:60,container:null,speed:300},now:Date.now,interaction:null,i:0,x:0,y:0,isScrolling:!1,prevTime:0,margin:0,speed:0,start:function(o){pt.isScrolling=!0,bn.default.cancel(pt.i),o.autoScroll=pt,pt.interaction=o,pt.prevTime=pt.now(),pt.i=bn.default.request(pt.scroll)},stop:function(){pt.isScrolling=!1,pt.interaction&&(pt.interaction.autoScroll=null),bn.default.cancel(pt.i)},scroll:function(){var o=pt.interaction,a=o.interactable,c=o.element,d=o.prepared.name,m=a.options[d].autoScroll,k=Gr(m.container,a,c),E=pt.now(),S=(E-pt.prevTime)/1e3,_=m.speed*S;if(_>=1){var j={x:pt.x*_,y:pt.y*_};if(j.x||j.y){var D=Xr(k);h.default.window(k)?k.scrollBy(j.x,j.y):k&&(k.scrollLeft+=j.x,k.scrollTop+=j.y);var Y=Xr(k),ae={x:Y.x-D.x,y:Y.y-D.y};(ae.x||ae.y)&&a.fire({type:"autoscroll",target:c,interactable:a,delta:ae,interaction:o,container:k})}pt.prevTime=E}pt.isScrolling&&(bn.default.cancel(pt.i),pt.i=bn.default.request(pt.scroll))},check:function(o,a){var c;return(c=o.options[a].autoScroll)==null?void 0:c.enabled},onInteractionMove:function(o){var a=o.interaction,c=o.pointer;if(a.interacting()&&pt.check(a.interactable,a.prepared.name))if(a.simulation)pt.x=pt.y=0;else{var d,m,k,E,S=a.interactable,_=a.element,j=a.prepared.name,D=S.options[j].autoScroll,Y=Gr(D.container,S,_);if(h.default.window(Y))E=c.clientX<pt.margin,d=c.clientY<pt.margin,m=c.clientX>Y.innerWidth-pt.margin,k=c.clientY>Y.innerHeight-pt.margin;else{var ae=G.getElementClientRect(Y);E=c.clientX<ae.left+pt.margin,d=c.clientY<ae.top+pt.margin,m=c.clientX>ae.right-pt.margin,k=c.clientY>ae.bottom-pt.margin}pt.x=m?1:E?-1:0,pt.y=k?1:d?-1:0,pt.isScrolling||(pt.margin=D.margin,pt.speed=D.speed,pt.start(a))}}};function Gr(o,a,c){return(h.default.string(o)?(0,U.getStringOptionResult)(o,a,c):o)||(0,n.getWindow)(c)}function Xr(o){return h.default.window(o)&&(o=window.document.body),{x:o.scrollLeft,y:o.scrollTop}}var ps={id:"auto-scroll",install:function(o){var a=o.defaults,c=o.actions;o.autoScroll=pt,pt.now=function(){return o.now()},c.phaselessTypes.autoscroll=!0,a.perAction.autoScroll=pt.defaults},listeners:{"interactions:new":function(o){o.interaction.autoScroll=null},"interactions:destroy":function(o){o.interaction.autoScroll=null,pt.stop(),pt.interaction&&(pt.interaction=null)},"interactions:stop":pt.stop,"interactions:action-move":function(o){return pt.onInteractionMove(o)}}},$o=ps;Qn.default=$o;var In={};Object.defineProperty(In,"__esModule",{value:!0}),In.copyAction=function(o,a){return o.name=a.name,o.axis=a.axis,o.edges=a.edges,o},In.sign=void 0,In.warnOnce=function(o,a){var c=!1;return function(){return c||(n.window.console.warn(a),c=!0),o.apply(this,arguments)}},In.sign=function(o){return o>=0?1:-1};var er={};function jo(o){return h.default.bool(o)?(this.options.styleCursor=o,this):o===null?(delete this.options.styleCursor,this):this.options.styleCursor}function Ui(o){return h.default.func(o)?(this.options.actionChecker=o,this):o===null?(delete this.options.actionChecker,this):this.options.actionChecker}Object.defineProperty(er,"__esModule",{value:!0}),er.default=void 0;var Hi={id:"auto-start/interactableMethods",install:function(o){var a=o.Interactable;a.prototype.getAction=function(c,d,m,k){var E=(function(S,_,j,D,Y){var ae=S.getRect(D),fe={action:null,interactable:S,interaction:j,element:D,rect:ae,buttons:_.buttons||{0:1,1:4,3:8,4:16}[_.button]};return Y.fire("auto-start:check",fe),fe.action})(this,d,m,k,o);return this.options.actionChecker?this.options.actionChecker(c,d,E,this,k,m):E},a.prototype.ignoreFrom=(0,In.warnOnce)((function(c){return this._backCompatOption("ignoreFrom",c)}),"Interactable.ignoreFrom() has been deprecated. Use Interactble.draggable({ignoreFrom: newValue})."),a.prototype.allowFrom=(0,In.warnOnce)((function(c){return this._backCompatOption("allowFrom",c)}),"Interactable.allowFrom() has been deprecated. Use Interactble.draggable({allowFrom: newValue})."),a.prototype.actionChecker=Ui,a.prototype.styleCursor=jo}};er.default=Hi;var tr={};function qi(o,a,c,d,m){return a.testIgnoreAllow(a.options[o.name],c,d)&&a.options[o.name].enabled&&ar(a,c,o,m)?o:null}function gs(o,a,c,d,m,k,E){for(var S=0,_=d.length;S<_;S++){var j=d[S],D=m[S],Y=j.getAction(a,c,o,D);if(Y){var ae=qi(Y,j,D,k,E);if(ae)return{action:ae,interactable:j,element:D}}}return{action:null,interactable:null,element:null}}function Wi(o,a,c,d,m){var k=[],E=[],S=d;function _(D){k.push(D),E.push(S)}for(;h.default.element(S);){k=[],E=[],m.interactables.forEachMatch(S,_);var j=gs(o,a,c,k,E,d,m);if(j.action&&!j.interactable.options[j.action.name].manualStart)return j;S=G.parentNode(S)}return{action:null,interactable:null,element:null}}function Bo(o,a,c){var d=a.action,m=a.interactable,k=a.element;d=d||{name:null},o.interactable=m,o.element=k,(0,In.copyAction)(o.prepared,d),o.rect=m&&d.name?m.getRect(k):null,Gi(o,c),c.fire("autoStart:prepared",{interaction:o})}function ar(o,a,c,d){var m=o.options,k=m[c.name].max,E=m[c.name].maxPerElement,S=d.autoStart.maxInteractions,_=0,j=0,D=0;if(!(k&&E&&S))return!1;for(var Y=0;Y<d.interactions.list.length;Y++){var ae=d.interactions.list[Y],fe=ae.prepared.name;if(ae.interacting()&&(++_>=S||ae.interactable===o&&((j+=fe===c.name?1:0)>=k||ae.element===a&&(D++,fe===c.name&&D>=E))))return!1}return S>0}function Vi(o,a){return h.default.number(o)?(a.autoStart.maxInteractions=o,this):a.autoStart.maxInteractions}function vi(o,a,c){var d=c.autoStart.cursorElement;d&&d!==o&&(d.style.cursor=""),o.ownerDocument.documentElement.style.cursor=a,o.style.cursor=a,c.autoStart.cursorElement=a?o:null}function Gi(o,a){var c=o.interactable,d=o.element,m=o.prepared;if(o.pointerType==="mouse"&&c&&c.options.styleCursor){var k="";if(m.name){var E=c.options[m.name].cursorChecker;k=h.default.func(E)?E(m,c,d,o._interacting):a.actions.map[m.name].getCursor(m)}vi(o.element,k||"",a)}else a.autoStart.cursorElement&&vi(a.autoStart.cursorElement,"",a)}Object.defineProperty(tr,"__esModule",{value:!0}),tr.default=void 0;var Do={id:"auto-start/base",before:["actions"],install:function(o){var a=o.interactStatic,c=o.defaults;o.usePlugin(er.default),c.base.actionChecker=null,c.base.styleCursor=!0,(0,ee.default)(c.perAction,{manualStart:!1,max:1/0,maxPerElement:1,allowFrom:null,ignoreFrom:null,mouseButtons:1}),a.maxInteractions=function(d){return Vi(d,o)},o.autoStart={maxInteractions:1/0,withinInteractionLimit:ar,cursorElement:null}},listeners:{"interactions:down":function(o,a){var c=o.interaction,d=o.pointer,m=o.event,k=o.eventTarget;c.interacting()||Bo(c,Wi(c,d,m,k,a),a)},"interactions:move":function(o,a){(function(c,d){var m=c.interaction,k=c.pointer,E=c.event,S=c.eventTarget;m.pointerType!=="mouse"||m.pointerIsDown||m.interacting()||Bo(m,Wi(m,k,E,S,d),d)})(o,a),(function(c,d){var m=c.interaction;if(m.pointerIsDown&&!m.interacting()&&m.pointerWasMoved&&m.prepared.name){d.fire("autoStart:before-start",c);var k=m.interactable,E=m.prepared.name;E&&k&&(k.options[E].manualStart||!ar(k,m.element,m.prepared,d)?m.stop():(m.start(m.prepared,k,m.element),Gi(m,d)))}})(o,a)},"interactions:stop":function(o,a){var c=o.interaction,d=c.interactable;d&&d.options.styleCursor&&vi(c.element,"",a)}},maxInteractions:Vi,withinInteractionLimit:ar,validateAction:qi},Xi=Do;tr.default=Xi;var bi={};Object.defineProperty(bi,"__esModule",{value:!0}),bi.default=void 0;var ms={id:"auto-start/dragAxis",listeners:{"autoStart:before-start":function(o,a){var c=o.interaction,d=o.eventTarget,m=o.dx,k=o.dy;if(c.prepared.name==="drag"){var E=Math.abs(m),S=Math.abs(k),_=c.interactable.options.drag,j=_.startAxis,D=E>S?"x":E<S?"y":"xy";if(c.prepared.axis=_.lockAxis==="start"?D[0]:_.lockAxis,D!=="xy"&&j!=="xy"&&j!==D){c.prepared.name=null;for(var Y=d,ae=function(ie){if(ie!==c.interactable){var Oe=c.interactable.options.drag;if(!Oe.manualStart&&ie.testIgnoreAllow(Oe,Y,d)){var We=ie.getAction(c.downPointer,c.downEvent,c,Y);if(We&&We.name==="drag"&&(function(Me,Qe){if(!Qe)return!1;var st=Qe.options.drag.startAxis;return Me==="xy"||st==="xy"||st===Me})(D,ie)&&tr.default.validateAction(We,ie,Y,d,a))return ie}}};h.default.element(Y);){var fe=a.interactables.forEachMatch(Y,ae);if(fe){c.prepared.name="drag",c.interactable=fe,c.element=Y;break}Y=(0,G.parentNode)(Y)}}}}}};bi.default=ms;var Zr={};function yi(o){var a=o.prepared&&o.prepared.name;if(!a)return null;var c=o.interactable.options;return c[a].hold||c[a].delay}Object.defineProperty(Zr,"__esModule",{value:!0}),Zr.default=void 0;var Zi={id:"auto-start/hold",install:function(o){var a=o.defaults;o.usePlugin(tr.default),a.perAction.hold=0,a.perAction.delay=0},listeners:{"interactions:new":function(o){o.interaction.autoStartHoldTimer=null},"autoStart:prepared":function(o){var a=o.interaction,c=yi(a);c>0&&(a.autoStartHoldTimer=setTimeout((function(){a.start(a.prepared,a.interactable,a.element)}),c))},"interactions:move":function(o){var a=o.interaction,c=o.duplicate;a.autoStartHoldTimer&&a.pointerWasMoved&&!c&&(clearTimeout(a.autoStartHoldTimer),a.autoStartHoldTimer=null)},"autoStart:before-start":function(o){var a=o.interaction;yi(a)>0&&(a.prepared.name=null)}},getHoldDuration:yi},No=Zi;Zr.default=No;var un={};Object.defineProperty(un,"__esModule",{value:!0}),un.default=void 0;var Er={id:"auto-start",install:function(o){o.usePlugin(tr.default),o.usePlugin(Zr.default),o.usePlugin(bi.default)}};un.default=Er;var qn={};function vs(o){return/^(always|never|auto)$/.test(o)?(this.options.preventDefault=o,this):h.default.bool(o)?(this.options.preventDefault=o?"always":"never",this):this.options.preventDefault}function bs(o){var a=o.interaction,c=o.event;a.interactable&&a.interactable.checkAndPreventDefault(c)}function wi(o){var a=o.Interactable;a.prototype.preventDefault=vs,a.prototype.checkAndPreventDefault=function(c){return(function(d,m,k){var E=d.options.preventDefault;if(E!=="never")if(E!=="always"){if(m.events.supportsPassive&&/^touch(start|move)$/.test(k.type)){var S=(0,n.getWindow)(k.target).document,_=m.getDocOptions(S);if(!_||!_.events||_.events.passive!==!1)return}/^(mouse|pointer|touch)*(down|start)/i.test(k.type)||h.default.element(k.target)&&(0,G.matchesSelector)(k.target,"input,select,textarea,[contenteditable=true],[contenteditable=true] *")||k.preventDefault()}else k.preventDefault()})(this,o,c)},o.interactions.docEvents.push({type:"dragstart",listener:function(c){for(var d=0;d<o.interactions.list.length;d++){var m=o.interactions.list[d];if(m.element&&(m.element===c.target||(0,G.nodeContains)(m.element,c.target)))return void m.interactable.checkAndPreventDefault(c)}}})}Object.defineProperty(qn,"__esModule",{value:!0}),qn.default=void 0,qn.install=wi;var zo={id:"core/interactablePreventDefault",install:wi,listeners:["down","move","up","cancel"].reduce((function(o,a){return o["interactions:".concat(a)]=bs,o}),{})};qn.default=zo;var Tr={};Object.defineProperty(Tr,"__esModule",{value:!0}),Tr.default=void 0,Tr.default={};var Or,_n={};Object.defineProperty(_n,"__esModule",{value:!0}),_n.default=void 0,(function(o){o.touchAction="touchAction",o.boxSizing="boxSizing",o.noListeners="noListeners"})(Or||(Or={})),Or.touchAction,Or.boxSizing,Or.noListeners;var Fo={id:"dev-tools",install:function(){}};_n.default=Fo;var Nn={};Object.defineProperty(Nn,"__esModule",{value:!0}),Nn.default=function o(a){var c={};for(var d in a){var m=a[d];h.default.plainObject(m)?c[d]=o(m):h.default.array(m)?c[d]=Te.from(m):c[d]=m}return c};var pr={};function Uo(o,a){return(function(c){if(Array.isArray(c))return c})(o)||(function(c,d){var m=c==null?null:typeof Symbol<"u"&&c[Symbol.iterator]||c["@@iterator"];if(m!=null){var k,E,S=[],_=!0,j=!1;try{for(m=m.call(c);!(_=(k=m.next()).done)&&(S.push(k.value),!d||S.length!==d);_=!0);}catch(D){j=!0,E=D}finally{try{_||m.return==null||m.return()}finally{if(j)throw E}}return S}})(o,a)||(function(c,d){if(c){if(typeof c=="string")return lr(c,d);var m=Object.prototype.toString.call(c).slice(8,-1);return m==="Object"&&c.constructor&&(m=c.constructor.name),m==="Map"||m==="Set"?Array.from(c):m==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(m)?lr(c,d):void 0}})(o,a)||(function(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)})()}function lr(o,a){(a==null||a>o.length)&&(a=o.length);for(var c=0,d=Array(a);c<a;c++)d[c]=o[c];return d}function gr(o,a){for(var c=0;c<a.length;c++){var d=a[c];d.enumerable=d.enumerable||!1,d.configurable=!0,"value"in d&&(d.writable=!0),Object.defineProperty(o,d.key,d)}}function Wn(o,a,c){return a in o?Object.defineProperty(o,a,{value:c,enumerable:!0,configurable:!0,writable:!0}):o[a]=c,o}Object.defineProperty(pr,"__esModule",{value:!0}),pr.default=void 0,pr.getRectOffset=Yi;var ys=(function(){function o(d){(function(m,k){if(!(m instanceof k))throw new TypeError("Cannot call a class as a function")})(this,o),Wn(this,"states",[]),Wn(this,"startOffset",{left:0,right:0,top:0,bottom:0}),Wn(this,"startDelta",void 0),Wn(this,"result",void 0),Wn(this,"endResult",void 0),Wn(this,"startEdges",void 0),Wn(this,"edges",void 0),Wn(this,"interaction",void 0),this.interaction=d,this.result=Yr(),this.edges={left:!1,right:!1,top:!1,bottom:!1}}var a,c;return a=o,(c=[{key:"start",value:function(d,m){var k=d.phase,E=this.interaction,S=(function(j){var D=j.interactable.options[j.prepared.name],Y=D.modifiers;return Y&&Y.length?Y:["snap","snapSize","snapEdges","restrict","restrictEdges","restrictSize"].map((function(ae){var fe=D[ae];return fe&&fe.enabled&&{options:fe,methods:fe._methods}})).filter((function(ae){return!!ae}))})(E);this.prepareStates(S),this.startEdges=(0,ee.default)({},E.edges),this.edges=(0,ee.default)({},this.startEdges),this.startOffset=Yi(E.rect,m),this.startDelta={x:0,y:0};var _=this.fillArg({phase:k,pageCoords:m,preEnd:!1});return this.result=Yr(),this.startAll(_),this.result=this.setAll(_)}},{key:"fillArg",value:function(d){var m=this.interaction;return d.interaction=m,d.interactable=m.interactable,d.element=m.element,d.rect||(d.rect=m.rect),d.edges||(d.edges=this.startEdges),d.startOffset=this.startOffset,d}},{key:"startAll",value:function(d){for(var m=0;m<this.states.length;m++){var k=this.states[m];k.methods.start&&(d.state=k,k.methods.start(d))}}},{key:"setAll",value:function(d){var m=d.phase,k=d.preEnd,E=d.skipModifiers,S=d.rect,_=d.edges;d.coords=(0,ee.default)({},d.pageCoords),d.rect=(0,ee.default)({},S),d.edges=(0,ee.default)({},_);for(var j=E?this.states.slice(E):this.states,D=Yr(d.coords,d.rect),Y=0;Y<j.length;Y++){var ae,fe=j[Y],ie=fe.options,Oe=(0,ee.default)({},d.coords),We=null;(ae=fe.methods)!=null&&ae.set&&this.shouldDo(ie,k,m)&&(d.state=fe,We=fe.methods.set(d),U.addEdges(d.edges,d.rect,{x:d.coords.x-Oe.x,y:d.coords.y-Oe.y})),D.eventProps.push(We)}(0,ee.default)(this.edges,d.edges),D.delta.x=d.coords.x-d.pageCoords.x,D.delta.y=d.coords.y-d.pageCoords.y,D.rectDelta.left=d.rect.left-S.left,D.rectDelta.right=d.rect.right-S.right,D.rectDelta.top=d.rect.top-S.top,D.rectDelta.bottom=d.rect.bottom-S.bottom;var Me=this.result.coords,Qe=this.result.rect;if(Me&&Qe){var st=D.rect.left!==Qe.left||D.rect.right!==Qe.right||D.rect.top!==Qe.top||D.rect.bottom!==Qe.bottom;D.changed=st||Me.x!==D.coords.x||Me.y!==D.coords.y}return D}},{key:"applyToInteraction",value:function(d){var m=this.interaction,k=d.phase,E=m.coords.cur,S=m.coords.start,_=this.result,j=this.startDelta,D=_.delta;k==="start"&&(0,ee.default)(this.startDelta,_.delta);for(var Y=0;Y<[[S,j],[E,D]].length;Y++){var ae=Uo([[S,j],[E,D]][Y],2),fe=ae[0],ie=ae[1];fe.page.x+=ie.x,fe.page.y+=ie.y,fe.client.x+=ie.x,fe.client.y+=ie.y}var Oe=this.result.rectDelta,We=d.rect||m.rect;We.left+=Oe.left,We.right+=Oe.right,We.top+=Oe.top,We.bottom+=Oe.bottom,We.width=We.right-We.left,We.height=We.bottom-We.top}},{key:"setAndApply",value:function(d){var m=this.interaction,k=d.phase,E=d.preEnd,S=d.skipModifiers,_=this.setAll(this.fillArg({preEnd:E,phase:k,pageCoords:d.modifiedCoords||m.coords.cur.page}));if(this.result=_,!_.changed&&(!S||S<this.states.length)&&m.interacting())return!1;if(d.modifiedCoords){var j=m.coords.cur.page,D={x:d.modifiedCoords.x-j.x,y:d.modifiedCoords.y-j.y};_.coords.x+=D.x,_.coords.y+=D.y,_.delta.x+=D.x,_.delta.y+=D.y}this.applyToInteraction(d)}},{key:"beforeEnd",value:function(d){var m=d.interaction,k=d.event,E=this.states;if(E&&E.length){for(var S=!1,_=0;_<E.length;_++){var j=E[_];d.state=j;var D=j.options,Y=j.methods,ae=Y.beforeEnd&&Y.beforeEnd(d);if(ae)return this.endResult=ae,!1;S=S||!S&&this.shouldDo(D,!0,d.phase,!0)}S&&m.move({event:k,preEnd:!0})}}},{key:"stop",value:function(d){var m=d.interaction;if(this.states&&this.states.length){var k=(0,ee.default)({states:this.states,interactable:m.interactable,element:m.element,rect:null},d);this.fillArg(k);for(var E=0;E<this.states.length;E++){var S=this.states[E];k.state=S,S.methods.stop&&S.methods.stop(k)}this.states=null,this.endResult=null}}},{key:"prepareStates",value:function(d){this.states=[];for(var m=0;m<d.length;m++){var k=d[m],E=k.options,S=k.methods,_=k.name;this.states.push({options:E,methods:S,index:m,name:_})}return this.states}},{key:"restoreInteractionCoords",value:function(d){var m=d.interaction,k=m.coords,E=m.rect,S=m.modification;if(S.result){for(var _=S.startDelta,j=S.result,D=j.delta,Y=j.rectDelta,ae=[[k.start,_],[k.cur,D]],fe=0;fe<ae.length;fe++){var ie=Uo(ae[fe],2),Oe=ie[0],We=ie[1];Oe.page.x-=We.x,Oe.page.y-=We.y,Oe.client.x-=We.x,Oe.client.y-=We.y}E.left-=Y.left,E.right-=Y.right,E.top-=Y.top,E.bottom-=Y.bottom}}},{key:"shouldDo",value:function(d,m,k,E){return!(!d||d.enabled===!1||E&&!d.endOnly||d.endOnly&&!m||k==="start"&&!d.setStart)}},{key:"copyFrom",value:function(d){this.startOffset=d.startOffset,this.startDelta=d.startDelta,this.startEdges=d.startEdges,this.edges=d.edges,this.states=d.states.map((function(m){return(0,Nn.default)(m)})),this.result=Yr((0,ee.default)({},d.result.coords),(0,ee.default)({},d.result.rect))}},{key:"destroy",value:function(){for(var d in this)this[d]=null}}])&&gr(a.prototype,c),Object.defineProperty(a,"prototype",{writable:!1}),o})();function Yr(o,a){return{rect:a,coords:o,delta:{x:0,y:0},rectDelta:{left:0,right:0,top:0,bottom:0},eventProps:[],changed:!0}}function Yi(o,a){return o?{left:a.x-o.left,top:a.y-o.top,right:o.right-a.x,bottom:o.bottom-a.y}:{left:0,top:0,right:0,bottom:0}}pr.default=ys;var tn={};function Kr(o){var a=o.iEvent,c=o.interaction.modification.result;c&&(a.modifiers=c.eventProps)}Object.defineProperty(tn,"__esModule",{value:!0}),tn.addEventModifiers=Kr,tn.default=void 0,tn.makeModifier=function(o,a){var c=o.defaults,d={start:o.start,set:o.set,beforeEnd:o.beforeEnd,stop:o.stop},m=function(k){var E=k||{};for(var S in E.enabled=E.enabled!==!1,c)S in E||(E[S]=c[S]);var _={options:E,methods:d,name:a,enable:function(){return E.enabled=!0,_},disable:function(){return E.enabled=!1,_}};return _};return a&&typeof a=="string"&&(m._defaults=c,m._methods=d),m};var Ki={id:"modifiers/base",before:["actions"],install:function(o){o.defaults.perAction.modifiers=[]},listeners:{"interactions:new":function(o){var a=o.interaction;a.modification=new pr.default(a)},"interactions:before-action-start":function(o){var a=o.interaction,c=o.interaction.modification;c.start(o,a.coords.start.page),a.edges=c.edges,c.applyToInteraction(o)},"interactions:before-action-move":function(o){var a=o.interaction,c=a.modification,d=c.setAndApply(o);return a.edges=c.edges,d},"interactions:before-action-end":function(o){var a=o.interaction,c=a.modification,d=c.beforeEnd(o);return a.edges=c.startEdges,d},"interactions:action-start":Kr,"interactions:action-move":Kr,"interactions:action-end":Kr,"interactions:after-action-start":function(o){return o.interaction.modification.restoreInteractionCoords(o)},"interactions:after-action-move":function(o){return o.interaction.modification.restoreInteractionCoords(o)},"interactions:stop":function(o){return o.interaction.modification.stop(o)}}},ws=Ki;tn.default=ws;var Ar={};Object.defineProperty(Ar,"__esModule",{value:!0}),Ar.defaults=void 0,Ar.defaults={base:{preventDefault:"auto",deltaSource:"page"},perAction:{enabled:!1,origin:{x:0,y:0}},actions:{}};var Jr={};function Ji(o){return Ji=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(a){return typeof a}:function(a){return a&&typeof Symbol=="function"&&a.constructor===Symbol&&a!==Symbol.prototype?"symbol":typeof a},Ji(o)}function Qi(o,a){for(var c=0;c<a.length;c++){var d=a[c];d.enumerable=d.enumerable||!1,d.configurable=!0,"value"in d&&(d.writable=!0),Object.defineProperty(o,d.key,d)}}function eo(o,a){return eo=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(c,d){return c.__proto__=d,c},eo(o,a)}function ks(o,a){if(a&&(Ji(a)==="object"||typeof a=="function"))return a;if(a!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return zt(o)}function zt(o){if(o===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return o}function ki(o){return ki=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(a){return a.__proto__||Object.getPrototypeOf(a)},ki(o)}function Ht(o,a,c){return a in o?Object.defineProperty(o,a,{value:c,enumerable:!0,configurable:!0,writable:!0}):o[a]=c,o}Object.defineProperty(Jr,"__esModule",{value:!0}),Jr.InteractEvent=void 0;var Ho=(function(o){(function(S,_){if(typeof _!="function"&&_!==null)throw new TypeError("Super expression must either be null or a function");S.prototype=Object.create(_&&_.prototype,{constructor:{value:S,writable:!0,configurable:!0}}),Object.defineProperty(S,"prototype",{writable:!1}),_&&eo(S,_)})(E,o);var a,c,d,m,k=(d=E,m=(function(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch{return!1}})(),function(){var S,_=ki(d);if(m){var j=ki(this).constructor;S=Reflect.construct(_,arguments,j)}else S=_.apply(this,arguments);return ks(this,S)});function E(S,_,j,D,Y,ae,fe){var ie;(function(Xt,At){if(!(Xt instanceof At))throw new TypeError("Cannot call a class as a function")})(this,E),Ht(zt(ie=k.call(this,S)),"relatedTarget",null),Ht(zt(ie),"screenX",void 0),Ht(zt(ie),"screenY",void 0),Ht(zt(ie),"button",void 0),Ht(zt(ie),"buttons",void 0),Ht(zt(ie),"ctrlKey",void 0),Ht(zt(ie),"shiftKey",void 0),Ht(zt(ie),"altKey",void 0),Ht(zt(ie),"metaKey",void 0),Ht(zt(ie),"page",void 0),Ht(zt(ie),"client",void 0),Ht(zt(ie),"delta",void 0),Ht(zt(ie),"rect",void 0),Ht(zt(ie),"x0",void 0),Ht(zt(ie),"y0",void 0),Ht(zt(ie),"t0",void 0),Ht(zt(ie),"dt",void 0),Ht(zt(ie),"duration",void 0),Ht(zt(ie),"clientX0",void 0),Ht(zt(ie),"clientY0",void 0),Ht(zt(ie),"velocity",void 0),Ht(zt(ie),"speed",void 0),Ht(zt(ie),"swipe",void 0),Ht(zt(ie),"axes",void 0),Ht(zt(ie),"preEnd",void 0),Y=Y||S.element;var Oe=S.interactable,We=(Oe&&Oe.options||Ar.defaults).deltaSource,Me=(0,pe.default)(Oe,Y,j),Qe=D==="start",st=D==="end",_t=Qe?zt(ie):S.prevEvent,jt=Qe?S.coords.start:st?{page:_t.page,client:_t.client,timeStamp:S.coords.cur.timeStamp}:S.coords.cur;return ie.page=(0,ee.default)({},jt.page),ie.client=(0,ee.default)({},jt.client),ie.rect=(0,ee.default)({},S.rect),ie.timeStamp=jt.timeStamp,st||(ie.page.x-=Me.x,ie.page.y-=Me.y,ie.client.x-=Me.x,ie.client.y-=Me.y),ie.ctrlKey=_.ctrlKey,ie.altKey=_.altKey,ie.shiftKey=_.shiftKey,ie.metaKey=_.metaKey,ie.button=_.button,ie.buttons=_.buttons,ie.target=Y,ie.currentTarget=Y,ie.preEnd=ae,ie.type=fe||j+(D||""),ie.interactable=Oe,ie.t0=Qe?S.pointers[S.pointers.length-1].downTime:_t.t0,ie.x0=S.coords.start.page.x-Me.x,ie.y0=S.coords.start.page.y-Me.y,ie.clientX0=S.coords.start.client.x-Me.x,ie.clientY0=S.coords.start.client.y-Me.y,ie.delta=Qe||st?{x:0,y:0}:{x:ie[We].x-_t[We].x,y:ie[We].y-_t[We].y},ie.dt=S.coords.delta.timeStamp,ie.duration=ie.timeStamp-ie.t0,ie.velocity=(0,ee.default)({},S.coords.velocity[We]),ie.speed=(0,tt.default)(ie.velocity.x,ie.velocity.y),ie.swipe=st||D==="inertiastart"?ie.getSwipe():null,ie}return a=E,(c=[{key:"getSwipe",value:function(){var S=this._interaction;if(S.prevEvent.speed<600||this.timeStamp-S.prevEvent.timeStamp>150)return null;var _=180*Math.atan2(S.prevEvent.velocityY,S.prevEvent.velocityX)/Math.PI;_<0&&(_+=360);var j=112.5<=_&&_<247.5,D=202.5<=_&&_<337.5;return{up:D,down:!D&&22.5<=_&&_<157.5,left:j,right:!j&&(292.5<=_||_<67.5),angle:_,speed:S.prevEvent.speed,velocity:{x:S.prevEvent.velocityX,y:S.prevEvent.velocityY}}}},{key:"preventDefault",value:function(){}},{key:"stopImmediatePropagation",value:function(){this.immediatePropagationStopped=this.propagationStopped=!0}},{key:"stopPropagation",value:function(){this.propagationStopped=!0}}])&&Qi(a.prototype,c),Object.defineProperty(a,"prototype",{writable:!1}),E})(Se.BaseEvent);Jr.InteractEvent=Ho,Object.defineProperties(Ho.prototype,{pageX:{get:function(){return this.page.x},set:function(o){this.page.x=o}},pageY:{get:function(){return this.page.y},set:function(o){this.page.y=o}},clientX:{get:function(){return this.client.x},set:function(o){this.client.x=o}},clientY:{get:function(){return this.client.y},set:function(o){this.client.y=o}},dx:{get:function(){return this.delta.x},set:function(o){this.delta.x=o}},dy:{get:function(){return this.delta.y},set:function(o){this.delta.y=o}},velocityX:{get:function(){return this.velocity.x},set:function(o){this.velocity.x=o}},velocityY:{get:function(){return this.velocity.y},set:function(o){this.velocity.y=o}}});var Mr={};function to(o,a,c){return Object.defineProperty(o,"prototype",{writable:!1}),o}function Ir(o,a,c){return a in o?Object.defineProperty(o,a,{value:c,enumerable:!0,configurable:!0,writable:!0}):o[a]=c,o}Object.defineProperty(Mr,"__esModule",{value:!0}),Mr.PointerInfo=void 0;var no=to((function o(a,c,d,m,k){(function(E,S){if(!(E instanceof S))throw new TypeError("Cannot call a class as a function")})(this,o),Ir(this,"id",void 0),Ir(this,"pointer",void 0),Ir(this,"event",void 0),Ir(this,"downTime",void 0),Ir(this,"downTarget",void 0),this.id=a,this.pointer=c,this.event=d,this.downTime=m,this.downTarget=k}));Mr.PointerInfo=no;var Qr,ei,yn={};function xs(o,a){for(var c=0;c<a.length;c++){var d=a[c];d.enumerable=d.enumerable||!1,d.configurable=!0,"value"in d&&(d.writable=!0),Object.defineProperty(o,d.key,d)}}function Ft(o,a,c){return a in o?Object.defineProperty(o,a,{value:c,enumerable:!0,configurable:!0,writable:!0}):o[a]=c,o}Object.defineProperty(yn,"__esModule",{value:!0}),yn.Interaction=void 0,Object.defineProperty(yn,"PointerInfo",{enumerable:!0,get:function(){return Mr.PointerInfo}}),yn.default=yn._ProxyValues=yn._ProxyMethods=void 0,yn._ProxyValues=Qr,(function(o){o.interactable="",o.element="",o.prepared="",o.pointerIsDown="",o.pointerWasMoved="",o._proxy=""})(Qr||(yn._ProxyValues=Qr={})),yn._ProxyMethods=ei,(function(o){o.start="",o.move="",o.end="",o.stop="",o.interacting=""})(ei||(yn._ProxyMethods=ei={}));var qo=0,ro=(function(){function o(d){var m=this,k=d.pointerType,E=d.scopeFire;(function(ae,fe){if(!(ae instanceof fe))throw new TypeError("Cannot call a class as a function")})(this,o),Ft(this,"interactable",null),Ft(this,"element",null),Ft(this,"rect",null),Ft(this,"_rects",void 0),Ft(this,"edges",null),Ft(this,"_scopeFire",void 0),Ft(this,"prepared",{name:null,axis:null,edges:null}),Ft(this,"pointerType",void 0),Ft(this,"pointers",[]),Ft(this,"downEvent",null),Ft(this,"downPointer",{}),Ft(this,"_latestPointer",{pointer:null,event:null,eventTarget:null}),Ft(this,"prevEvent",null),Ft(this,"pointerIsDown",!1),Ft(this,"pointerWasMoved",!1),Ft(this,"_interacting",!1),Ft(this,"_ending",!1),Ft(this,"_stopped",!0),Ft(this,"_proxy",null),Ft(this,"simulation",null),Ft(this,"doMove",(0,In.warnOnce)((function(ae){this.move(ae)}),"The interaction.doMove() method has been renamed to interaction.move()")),Ft(this,"coords",{start:ve.newCoords(),prev:ve.newCoords(),cur:ve.newCoords(),delta:ve.newCoords(),velocity:ve.newCoords()}),Ft(this,"_id",qo++),this._scopeFire=E,this.pointerType=k;var S=this;this._proxy={};var _=function(ae){Object.defineProperty(m._proxy,ae,{get:function(){return S[ae]}})};for(var j in Qr)_(j);var D=function(ae){Object.defineProperty(m._proxy,ae,{value:function(){return S[ae].apply(S,arguments)}})};for(var Y in ei)D(Y);this._scopeFire("interactions:new",{interaction:this})}var a,c;return a=o,c=[{key:"pointerMoveTolerance",get:function(){return 1}},{key:"pointerDown",value:function(d,m,k){var E=this.updatePointer(d,m,k,!0),S=this.pointers[E];this._scopeFire("interactions:down",{pointer:d,event:m,eventTarget:k,pointerIndex:E,pointerInfo:S,type:"down",interaction:this})}},{key:"start",value:function(d,m,k){return!(this.interacting()||!this.pointerIsDown||this.pointers.length<(d.name==="gesture"?2:1)||!m.options[d.name].enabled)&&((0,In.copyAction)(this.prepared,d),this.interactable=m,this.element=k,this.rect=m.getRect(k),this.edges=this.prepared.edges?(0,ee.default)({},this.prepared.edges):{left:!0,right:!0,top:!0,bottom:!0},this._stopped=!1,this._interacting=this._doPhase({interaction:this,event:this.downEvent,phase:"start"})&&!this._stopped,this._interacting)}},{key:"pointerMove",value:function(d,m,k){this.simulation||this.modification&&this.modification.endResult||this.updatePointer(d,m,k,!1);var E,S,_=this.coords.cur.page.x===this.coords.prev.page.x&&this.coords.cur.page.y===this.coords.prev.page.y&&this.coords.cur.client.x===this.coords.prev.client.x&&this.coords.cur.client.y===this.coords.prev.client.y;this.pointerIsDown&&!this.pointerWasMoved&&(E=this.coords.cur.client.x-this.coords.start.client.x,S=this.coords.cur.client.y-this.coords.start.client.y,this.pointerWasMoved=(0,tt.default)(E,S)>this.pointerMoveTolerance);var j=this.getPointerIndex(d),D={pointer:d,pointerIndex:j,pointerInfo:this.pointers[j],event:m,type:"move",eventTarget:k,dx:E,dy:S,duplicate:_,interaction:this};_||ve.setCoordVelocity(this.coords.velocity,this.coords.delta),this._scopeFire("interactions:move",D),_||this.simulation||(this.interacting()&&(D.type=null,this.move(D)),this.pointerWasMoved&&ve.copyCoords(this.coords.prev,this.coords.cur))}},{key:"move",value:function(d){d&&d.event||ve.setZeroCoords(this.coords.delta),(d=(0,ee.default)({pointer:this._latestPointer.pointer,event:this._latestPointer.event,eventTarget:this._latestPointer.eventTarget,interaction:this},d||{})).phase="move",this._doPhase(d)}},{key:"pointerUp",value:function(d,m,k,E){var S=this.getPointerIndex(d);S===-1&&(S=this.updatePointer(d,m,k,!1));var _=/cancel$/i.test(m.type)?"cancel":"up";this._scopeFire("interactions:".concat(_),{pointer:d,pointerIndex:S,pointerInfo:this.pointers[S],event:m,eventTarget:k,type:_,curEventTarget:E,interaction:this}),this.simulation||this.end(m),this.removePointer(d,m)}},{key:"documentBlur",value:function(d){this.end(d),this._scopeFire("interactions:blur",{event:d,type:"blur",interaction:this})}},{key:"end",value:function(d){var m;this._ending=!0,d=d||this._latestPointer.event,this.interacting()&&(m=this._doPhase({event:d,interaction:this,phase:"end"})),this._ending=!1,m===!0&&this.stop()}},{key:"currentAction",value:function(){return this._interacting?this.prepared.name:null}},{key:"interacting",value:function(){return this._interacting}},{key:"stop",value:function(){this._scopeFire("interactions:stop",{interaction:this}),this.interactable=this.element=null,this._interacting=!1,this._stopped=!0,this.prepared.name=this.prevEvent=null}},{key:"getPointerIndex",value:function(d){var m=ve.getPointerId(d);return this.pointerType==="mouse"||this.pointerType==="pen"?this.pointers.length-1:Te.findIndex(this.pointers,(function(k){return k.id===m}))}},{key:"getPointerInfo",value:function(d){return this.pointers[this.getPointerIndex(d)]}},{key:"updatePointer",value:function(d,m,k,E){var S=ve.getPointerId(d),_=this.getPointerIndex(d),j=this.pointers[_];return E=E!==!1&&(E||/(down|start)$/i.test(m.type)),j?j.pointer=d:(j=new Mr.PointerInfo(S,d,m,null,null),_=this.pointers.length,this.pointers.push(j)),ve.setCoords(this.coords.cur,this.pointers.map((function(D){return D.pointer})),this._now()),ve.setCoordDeltas(this.coords.delta,this.coords.prev,this.coords.cur),E&&(this.pointerIsDown=!0,j.downTime=this.coords.cur.timeStamp,j.downTarget=k,ve.pointerExtend(this.downPointer,d),this.interacting()||(ve.copyCoords(this.coords.start,this.coords.cur),ve.copyCoords(this.coords.prev,this.coords.cur),this.downEvent=m,this.pointerWasMoved=!1)),this._updateLatestPointer(d,m,k),this._scopeFire("interactions:update-pointer",{pointer:d,event:m,eventTarget:k,down:E,pointerInfo:j,pointerIndex:_,interaction:this}),_}},{key:"removePointer",value:function(d,m){var k=this.getPointerIndex(d);if(k!==-1){var E=this.pointers[k];this._scopeFire("interactions:remove-pointer",{pointer:d,event:m,eventTarget:null,pointerIndex:k,pointerInfo:E,interaction:this}),this.pointers.splice(k,1),this.pointerIsDown=!1}}},{key:"_updateLatestPointer",value:function(d,m,k){this._latestPointer.pointer=d,this._latestPointer.event=m,this._latestPointer.eventTarget=k}},{key:"destroy",value:function(){this._latestPointer.pointer=null,this._latestPointer.event=null,this._latestPointer.eventTarget=null}},{key:"_createPreparedEvent",value:function(d,m,k,E){return new Jr.InteractEvent(this,d,this.prepared.name,m,this.element,k,E)}},{key:"_fireEvent",value:function(d){var m;(m=this.interactable)==null||m.fire(d),(!this.prevEvent||d.timeStamp>=this.prevEvent.timeStamp)&&(this.prevEvent=d)}},{key:"_doPhase",value:function(d){var m=d.event,k=d.phase,E=d.preEnd,S=d.type,_=this.rect;if(_&&k==="move"&&(U.addEdges(this.edges,_,this.coords.delta[this.interactable.options.deltaSource]),_.width=_.right-_.left,_.height=_.bottom-_.top),this._scopeFire("interactions:before-action-".concat(k),d)===!1)return!1;var j=d.iEvent=this._createPreparedEvent(m,k,E,S);return this._scopeFire("interactions:action-".concat(k),d),k==="start"&&(this.prevEvent=j),this._fireEvent(j),this._scopeFire("interactions:after-action-".concat(k),d),!0}},{key:"_now",value:function(){return Date.now()}}],c&&xs(a.prototype,c),Object.defineProperty(a,"prototype",{writable:!1}),o})();yn.Interaction=ro;var io=ro;yn.default=io;var ur={};function Wo(o){o.pointerIsDown&&(g(o.coords.cur,o.offset.total),o.offset.pending.x=0,o.offset.pending.y=0)}function Vo(o){s(o.interaction)}function s(o){if(!(function(c){return!(!c.offset.pending.x&&!c.offset.pending.y)})(o))return!1;var a=o.offset.pending;return g(o.coords.cur,a),g(o.coords.delta,a),U.addEdges(o.edges,o.rect,a),a.x=0,a.y=0,!0}function f(o){var a=o.x,c=o.y;this.offset.pending.x+=a,this.offset.pending.y+=c,this.offset.total.x+=a,this.offset.total.y+=c}function g(o,a){var c=o.page,d=o.client,m=a.x,k=a.y;c.x+=m,c.y+=k,d.x+=m,d.y+=k}Object.defineProperty(ur,"__esModule",{value:!0}),ur.addTotal=Wo,ur.applyPending=s,ur.default=void 0,yn._ProxyMethods.offsetBy="";var y={id:"offset",before:["modifiers","pointer-events","actions","inertia"],install:function(o){o.Interaction.prototype.offsetBy=f},listeners:{"interactions:new":function(o){o.interaction.offset={total:{x:0,y:0},pending:{x:0,y:0}}},"interactions:update-pointer":function(o){return Wo(o.interaction)},"interactions:before-action-start":Vo,"interactions:before-action-move":Vo,"interactions:before-action-end":function(o){var a=o.interaction;if(s(a))return a.move({offset:!0}),a.end(),!1},"interactions:stop":function(o){var a=o.interaction;a.offset.total.x=0,a.offset.total.y=0,a.offset.pending.x=0,a.offset.pending.y=0}}},C=y;ur.default=C;var T={};function A(o,a){for(var c=0;c<a.length;c++){var d=a[c];d.enumerable=d.enumerable||!1,d.configurable=!0,"value"in d&&(d.writable=!0),Object.defineProperty(o,d.key,d)}}function q(o,a,c){return a in o?Object.defineProperty(o,a,{value:c,enumerable:!0,configurable:!0,writable:!0}):o[a]=c,o}Object.defineProperty(T,"__esModule",{value:!0}),T.default=T.InertiaState=void 0;var X=(function(){function o(d){(function(m,k){if(!(m instanceof k))throw new TypeError("Cannot call a class as a function")})(this,o),q(this,"active",!1),q(this,"isModified",!1),q(this,"smoothEnd",!1),q(this,"allowResume",!1),q(this,"modification",void 0),q(this,"modifierCount",0),q(this,"modifierArg",void 0),q(this,"startCoords",void 0),q(this,"t0",0),q(this,"v0",0),q(this,"te",0),q(this,"targetOffset",void 0),q(this,"modifiedOffset",void 0),q(this,"currentOffset",void 0),q(this,"lambda_v0",0),q(this,"one_ve_v0",0),q(this,"timeout",void 0),q(this,"interaction",void 0),this.interaction=d}var a,c;return a=o,(c=[{key:"start",value:function(d){var m=this.interaction,k=re(m);if(!k||!k.enabled)return!1;var E=m.coords.velocity.client,S=(0,tt.default)(E.x,E.y),_=this.modification||(this.modification=new pr.default(m));if(_.copyFrom(m.modification),this.t0=m._now(),this.allowResume=k.allowResume,this.v0=S,this.currentOffset={x:0,y:0},this.startCoords=m.coords.cur.page,this.modifierArg=_.fillArg({pageCoords:this.startCoords,preEnd:!0,phase:"inertiastart"}),this.t0-m.coords.cur.timeStamp<50&&S>k.minSpeed&&S>k.endSpeed)this.startInertia();else{if(_.result=_.setAll(this.modifierArg),!_.result.changed)return!1;this.startSmoothEnd()}return m.modification.result.rect=null,m.offsetBy(this.targetOffset),m._doPhase({interaction:m,event:d,phase:"inertiastart"}),m.offsetBy({x:-this.targetOffset.x,y:-this.targetOffset.y}),m.modification.result.rect=null,this.active=!0,m.simulation=this,!0}},{key:"startInertia",value:function(){var d=this,m=this.interaction.coords.velocity.client,k=re(this.interaction),E=k.resistance,S=-Math.log(k.endSpeed/this.v0)/E;this.targetOffset={x:(m.x-S)/E,y:(m.y-S)/E},this.te=S,this.lambda_v0=E/this.v0,this.one_ve_v0=1-k.endSpeed/this.v0;var _=this.modification,j=this.modifierArg;j.pageCoords={x:this.startCoords.x+this.targetOffset.x,y:this.startCoords.y+this.targetOffset.y},_.result=_.setAll(j),_.result.changed&&(this.isModified=!0,this.modifiedOffset={x:this.targetOffset.x+_.result.delta.x,y:this.targetOffset.y+_.result.delta.y}),this.onNextFrame((function(){return d.inertiaTick()}))}},{key:"startSmoothEnd",value:function(){var d=this;this.smoothEnd=!0,this.isModified=!0,this.targetOffset={x:this.modification.result.delta.x,y:this.modification.result.delta.y},this.onNextFrame((function(){return d.smoothEndTick()}))}},{key:"onNextFrame",value:function(d){var m=this;this.timeout=bn.default.request((function(){m.active&&d()}))}},{key:"inertiaTick",value:function(){var d,m,k,E,S,_=this,j=this.interaction,D=re(j).resistance,Y=(j._now()-this.t0)/1e3;if(Y<this.te){var ae,fe=1-(Math.exp(-D*Y)-this.lambda_v0)/this.one_ve_v0;this.isModified?(d=this.targetOffset.x,m=this.targetOffset.y,k=this.modifiedOffset.x,E=this.modifiedOffset.y,ae={x:ke(S=fe,0,d,k),y:ke(S,0,m,E)}):ae={x:this.targetOffset.x*fe,y:this.targetOffset.y*fe};var ie={x:ae.x-this.currentOffset.x,y:ae.y-this.currentOffset.y};this.currentOffset.x+=ie.x,this.currentOffset.y+=ie.y,j.offsetBy(ie),j.move(),this.onNextFrame((function(){return _.inertiaTick()}))}else j.offsetBy({x:this.modifiedOffset.x-this.currentOffset.x,y:this.modifiedOffset.y-this.currentOffset.y}),this.end()}},{key:"smoothEndTick",value:function(){var d=this,m=this.interaction,k=m._now()-this.t0,E=re(m).smoothEndDuration;if(k<E){var S={x:oe(k,0,this.targetOffset.x,E),y:oe(k,0,this.targetOffset.y,E)},_={x:S.x-this.currentOffset.x,y:S.y-this.currentOffset.y};this.currentOffset.x+=_.x,this.currentOffset.y+=_.y,m.offsetBy(_),m.move({skipModifiers:this.modifierCount}),this.onNextFrame((function(){return d.smoothEndTick()}))}else m.offsetBy({x:this.targetOffset.x-this.currentOffset.x,y:this.targetOffset.y-this.currentOffset.y}),this.end()}},{key:"resume",value:function(d){var m=d.pointer,k=d.event,E=d.eventTarget,S=this.interaction;S.offsetBy({x:-this.currentOffset.x,y:-this.currentOffset.y}),S.updatePointer(m,k,E,!0),S._doPhase({interaction:S,event:k,phase:"resume"}),(0,ve.copyCoords)(S.coords.prev,S.coords.cur),this.stop()}},{key:"end",value:function(){this.interaction.move(),this.interaction.end(),this.stop()}},{key:"stop",value:function(){this.active=this.smoothEnd=!1,this.interaction.simulation=null,bn.default.cancel(this.timeout)}}])&&A(a.prototype,c),Object.defineProperty(a,"prototype",{writable:!1}),o})();function re(o){var a=o.interactable,c=o.prepared;return a&&a.options&&c.name&&a.options[c.name].inertia}T.InertiaState=X;var he={id:"inertia",before:["modifiers","actions"],install:function(o){var a=o.defaults;o.usePlugin(ur.default),o.usePlugin(tn.default),o.actions.phases.inertiastart=!0,o.actions.phases.resume=!0,a.perAction.inertia={enabled:!1,resistance:10,minSpeed:100,endSpeed:10,allowResume:!0,smoothEndDuration:300}},listeners:{"interactions:new":function(o){var a=o.interaction;a.inertia=new X(a)},"interactions:before-action-end":function(o){var a=o.interaction,c=o.event;return(!a._interacting||a.simulation||!a.inertia.start(c))&&null},"interactions:down":function(o){var a=o.interaction,c=o.eventTarget,d=a.inertia;if(d.active)for(var m=c;h.default.element(m);){if(m===a.element){d.resume(o);break}m=G.parentNode(m)}},"interactions:stop":function(o){var a=o.interaction.inertia;a.active&&a.stop()},"interactions:before-action-resume":function(o){var a=o.interaction.modification;a.stop(o),a.start(o,o.interaction.coords.cur.page),a.applyToInteraction(o)},"interactions:before-action-inertiastart":function(o){return o.interaction.modification.setAndApply(o)},"interactions:action-resume":tn.addEventModifiers,"interactions:action-inertiastart":tn.addEventModifiers,"interactions:after-action-inertiastart":function(o){return o.interaction.modification.restoreInteractionCoords(o)},"interactions:after-action-resume":function(o){return o.interaction.modification.restoreInteractionCoords(o)}}};function ke(o,a,c,d){var m=1-o;return m*m*a+2*m*o*c+o*o*d}function oe(o,a,c,d){return-c*(o/=d)*(o-2)+a}var ue=he;T.default=ue;var Ge={};function ut(o,a){for(var c=0;c<a.length;c++){var d=a[c];d.enumerable=d.enumerable||!1,d.configurable=!0,"value"in d&&(d.writable=!0),Object.defineProperty(o,d.key,d)}}function Xe(o,a,c){return a in o?Object.defineProperty(o,a,{value:c,enumerable:!0,configurable:!0,writable:!0}):o[a]=c,o}function Vt(o,a){for(var c=0;c<a.length;c++){var d=a[c];if(o.immediatePropagationStopped)break;d(o)}}Object.defineProperty(Ge,"__esModule",{value:!0}),Ge.Eventable=void 0;var ln=(function(){function o(d){(function(m,k){if(!(m instanceof k))throw new TypeError("Cannot call a class as a function")})(this,o),Xe(this,"options",void 0),Xe(this,"types",{}),Xe(this,"propagationStopped",!1),Xe(this,"immediatePropagationStopped",!1),Xe(this,"global",void 0),this.options=(0,ee.default)({},d||{})}var a,c;return a=o,(c=[{key:"fire",value:function(d){var m,k=this.global;(m=this.types[d.type])&&Vt(d,m),!d.propagationStopped&&k&&(m=k[d.type])&&Vt(d,m)}},{key:"on",value:function(d,m){var k=(0,Ie.default)(d,m);for(d in k)this.types[d]=Te.merge(this.types[d]||[],k[d])}},{key:"off",value:function(d,m){var k=(0,Ie.default)(d,m);for(d in k){var E=this.types[d];if(E&&E.length)for(var S=0;S<k[d].length;S++){var _=k[d][S],j=E.indexOf(_);j!==-1&&E.splice(j,1)}}}},{key:"getRect",value:function(d){return null}}])&&ut(a.prototype,c),Object.defineProperty(a,"prototype",{writable:!1}),o})();Ge.Eventable=ln;var pn={};Object.defineProperty(pn,"__esModule",{value:!0}),pn.default=function(o,a){if(a.phaselessTypes[o])return!0;for(var c in a.map)if(o.indexOf(c)===0&&o.substr(c.length)in a.phases)return!0;return!1};var Lt={};Object.defineProperty(Lt,"__esModule",{value:!0}),Lt.createInteractStatic=function(o){var a=function c(d,m){var k=o.interactables.get(d,m);return k||((k=o.interactables.new(d,m)).events.global=c.globalEvents),k};return a.getPointerAverage=ve.pointerAverage,a.getTouchBBox=ve.touchBBox,a.getTouchDistance=ve.touchDistance,a.getTouchAngle=ve.touchAngle,a.getElementRect=G.getElementRect,a.getElementClientRect=G.getElementClientRect,a.matchesSelector=G.matchesSelector,a.closest=G.closest,a.globalEvents={},a.version="1.10.18",a.scope=o,a.use=function(c,d){return this.scope.usePlugin(c,d),this},a.isSet=function(c,d){return!!this.scope.interactables.get(c,d&&d.context)},a.on=(0,In.warnOnce)((function(c,d,m){if(h.default.string(c)&&c.search(" ")!==-1&&(c=c.trim().split(/ +/)),h.default.array(c)){for(var k=0;k<c.length;k++){var E=c[k];this.on(E,d,m)}return this}if(h.default.object(c)){for(var S in c)this.on(S,c[S],d);return this}return(0,pn.default)(c,this.scope.actions)?this.globalEvents[c]?this.globalEvents[c].push(d):this.globalEvents[c]=[d]:this.scope.events.add(this.scope.document,c,d,{options:m}),this}),"The interact.on() method is being deprecated"),a.off=(0,In.warnOnce)((function(c,d,m){if(h.default.string(c)&&c.search(" ")!==-1&&(c=c.trim().split(/ +/)),h.default.array(c)){for(var k=0;k<c.length;k++){var E=c[k];this.off(E,d,m)}return this}if(h.default.object(c)){for(var S in c)this.off(S,c[S],d);return this}var _;return(0,pn.default)(c,this.scope.actions)?c in this.globalEvents&&(_=this.globalEvents[c].indexOf(d))!==-1&&this.globalEvents[c].splice(_,1):this.scope.events.remove(this.scope.document,c,d,m),this}),"The interact.off() method is being deprecated"),a.debug=function(){return this.scope},a.supportsTouch=function(){return $.default.supportsTouch},a.supportsPointerEvent=function(){return $.default.supportsPointerEvent},a.stop=function(){for(var c=0;c<this.scope.interactions.list.length;c++)this.scope.interactions.list[c].stop();return this},a.pointerMoveTolerance=function(c){return h.default.number(c)?(this.scope.interactions.pointerMoveTolerance=c,this):this.scope.interactions.pointerMoveTolerance},a.addDocument=function(c,d){this.scope.addDocument(c,d)},a.removeDocument=function(c){this.scope.removeDocument(c)},a};var ht={};function Pn(o,a){for(var c=0;c<a.length;c++){var d=a[c];d.enumerable=d.enumerable||!1,d.configurable=!0,"value"in d&&(d.writable=!0),Object.defineProperty(o,d.key,d)}}function xt(o,a,c){return a in o?Object.defineProperty(o,a,{value:c,enumerable:!0,configurable:!0,writable:!0}):o[a]=c,o}Object.defineProperty(ht,"__esModule",{value:!0}),ht.Interactable=void 0;var Yt=(function(){function o(d,m,k,E){(function(S,_){if(!(S instanceof _))throw new TypeError("Cannot call a class as a function")})(this,o),xt(this,"options",void 0),xt(this,"_actions",void 0),xt(this,"target",void 0),xt(this,"events",new Ge.Eventable),xt(this,"_context",void 0),xt(this,"_win",void 0),xt(this,"_doc",void 0),xt(this,"_scopeEvents",void 0),xt(this,"_rectChecker",void 0),this._actions=m.actions,this.target=d,this._context=m.context||k,this._win=(0,n.getWindow)((0,G.trySelector)(d)?this._context:d),this._doc=this._win.document,this._scopeEvents=E,this.set(m)}var a,c;return a=o,(c=[{key:"_defaults",get:function(){return{base:{},perAction:{},actions:{}}}},{key:"setOnEvents",value:function(d,m){return h.default.func(m.onstart)&&this.on("".concat(d,"start"),m.onstart),h.default.func(m.onmove)&&this.on("".concat(d,"move"),m.onmove),h.default.func(m.onend)&&this.on("".concat(d,"end"),m.onend),h.default.func(m.oninertiastart)&&this.on("".concat(d,"inertiastart"),m.oninertiastart),this}},{key:"updatePerActionListeners",value:function(d,m,k){(h.default.array(m)||h.default.object(m))&&this.off(d,m),(h.default.array(k)||h.default.object(k))&&this.on(d,k)}},{key:"setPerAction",value:function(d,m){var k=this._defaults;for(var E in m){var S=E,_=this.options[d],j=m[S];S==="listeners"&&this.updatePerActionListeners(d,_.listeners,j),h.default.array(j)?_[S]=Te.from(j):h.default.plainObject(j)?(_[S]=(0,ee.default)(_[S]||{},(0,Nn.default)(j)),h.default.object(k.perAction[S])&&"enabled"in k.perAction[S]&&(_[S].enabled=j.enabled!==!1)):h.default.bool(j)&&h.default.object(k.perAction[S])?_[S].enabled=j:_[S]=j}}},{key:"getRect",value:function(d){return d=d||(h.default.element(this.target)?this.target:null),h.default.string(this.target)&&(d=d||this._context.querySelector(this.target)),(0,G.getElementRect)(d)}},{key:"rectChecker",value:function(d){var m=this;return h.default.func(d)?(this._rectChecker=d,this.getRect=function(k){var E=(0,ee.default)({},m._rectChecker(k));return"width"in E||(E.width=E.right-E.left,E.height=E.bottom-E.top),E},this):d===null?(delete this.getRect,delete this._rectChecker,this):this.getRect}},{key:"_backCompatOption",value:function(d,m){if((0,G.trySelector)(m)||h.default.object(m)){for(var k in this.options[d]=m,this._actions.map)this.options[k][d]=m;return this}return this.options[d]}},{key:"origin",value:function(d){return this._backCompatOption("origin",d)}},{key:"deltaSource",value:function(d){return d==="page"||d==="client"?(this.options.deltaSource=d,this):this.options.deltaSource}},{key:"context",value:function(){return this._context}},{key:"inContext",value:function(d){return this._context===d.ownerDocument||(0,G.nodeContains)(this._context,d)}},{key:"testIgnoreAllow",value:function(d,m,k){return!this.testIgnore(d.ignoreFrom,m,k)&&this.testAllow(d.allowFrom,m,k)}},{key:"testAllow",value:function(d,m,k){return!d||!!h.default.element(k)&&(h.default.string(d)?(0,G.matchesUpTo)(k,d,m):!!h.default.element(d)&&(0,G.nodeContains)(d,k))}},{key:"testIgnore",value:function(d,m,k){return!(!d||!h.default.element(k))&&(h.default.string(d)?(0,G.matchesUpTo)(k,d,m):!!h.default.element(d)&&(0,G.nodeContains)(d,k))}},{key:"fire",value:function(d){return this.events.fire(d),this}},{key:"_onOff",value:function(d,m,k,E){h.default.object(m)&&!h.default.array(m)&&(E=k,k=null);var S=d==="on"?"add":"remove",_=(0,Ie.default)(m,k);for(var j in _){j==="wheel"&&(j=$.default.wheelEvent);for(var D=0;D<_[j].length;D++){var Y=_[j][D];(0,pn.default)(j,this._actions)?this.events[d](j,Y):h.default.string(this.target)?this._scopeEvents["".concat(S,"Delegate")](this.target,this._context,j,Y,E):this._scopeEvents[S](this.target,j,Y,E)}}return this}},{key:"on",value:function(d,m,k){return this._onOff("on",d,m,k)}},{key:"off",value:function(d,m,k){return this._onOff("off",d,m,k)}},{key:"set",value:function(d){var m=this._defaults;for(var k in h.default.object(d)||(d={}),this.options=(0,Nn.default)(m.base),this._actions.methodDict){var E=k,S=this._actions.methodDict[E];this.options[E]={},this.setPerAction(E,(0,ee.default)((0,ee.default)({},m.perAction),m.actions[E])),this[S](d[E])}for(var _ in d)h.default.func(this[_])&&this[_](d[_]);return this}},{key:"unset",value:function(){if(h.default.string(this.target))for(var d in this._scopeEvents.delegatedEvents)for(var m=this._scopeEvents.delegatedEvents[d],k=m.length-1;k>=0;k--){var E=m[k],S=E.selector,_=E.context,j=E.listeners;S===this.target&&_===this._context&&m.splice(k,1);for(var D=j.length-1;D>=0;D--)this._scopeEvents.removeDelegate(this.target,this._context,d,j[D][0],j[D][1])}else this._scopeEvents.remove(this.target,"all")}}])&&Pn(a.prototype,c),Object.defineProperty(a,"prototype",{writable:!1}),o})();ht.Interactable=Yt;var cr={};function xi(o,a){for(var c=0;c<a.length;c++){var d=a[c];d.enumerable=d.enumerable||!1,d.configurable=!0,"value"in d&&(d.writable=!0),Object.defineProperty(o,d.key,d)}}function kn(o,a,c){return a in o?Object.defineProperty(o,a,{value:c,enumerable:!0,configurable:!0,writable:!0}):o[a]=c,o}Object.defineProperty(cr,"__esModule",{value:!0}),cr.InteractableSet=void 0;var mr=(function(){function o(d){var m=this;(function(k,E){if(!(k instanceof E))throw new TypeError("Cannot call a class as a function")})(this,o),kn(this,"list",[]),kn(this,"selectorMap",{}),kn(this,"scope",void 0),this.scope=d,d.addListeners({"interactable:unset":function(k){var E=k.interactable,S=E.target,_=E._context,j=h.default.string(S)?m.selectorMap[S]:S[m.scope.id],D=Te.findIndex(j,(function(Y){return Y.context===_}));j[D]&&(j[D].context=null,j[D].interactable=null),j.splice(D,1)}})}var a,c;return a=o,(c=[{key:"new",value:function(d,m){m=(0,ee.default)(m||{},{actions:this.scope.actions});var k=new this.scope.Interactable(d,m,this.scope.document,this.scope.events),E={context:k._context,interactable:k};return this.scope.addDocument(k._doc),this.list.push(k),h.default.string(d)?(this.selectorMap[d]||(this.selectorMap[d]=[]),this.selectorMap[d].push(E)):(k.target[this.scope.id]||Object.defineProperty(d,this.scope.id,{value:[],configurable:!0}),d[this.scope.id].push(E)),this.scope.fire("interactable:new",{target:d,options:m,interactable:k,win:this.scope._win}),k}},{key:"get",value:function(d,m){var k=m&&m.context||this.scope.document,E=h.default.string(d),S=E?this.selectorMap[d]:d[this.scope.id];if(!S)return null;var _=Te.find(S,(function(j){return j.context===k&&(E||j.interactable.inContext(d))}));return _&&_.interactable}},{key:"forEachMatch",value:function(d,m){for(var k=0;k<this.list.length;k++){var E=this.list[k],S=void 0;if((h.default.string(E.target)?h.default.element(d)&&G.matchesSelector(d,E.target):d===E.target)&&E.inContext(d)&&(S=m(E)),S!==void 0)return S}}}])&&xi(a.prototype,c),Object.defineProperty(a,"prototype",{writable:!1}),o})();cr.InteractableSet=mr;var nr={};function En(o,a){for(var c=0;c<a.length;c++){var d=a[c];d.enumerable=d.enumerable||!1,d.configurable=!0,"value"in d&&(d.writable=!0),Object.defineProperty(o,d.key,d)}}function dr(o,a,c){return a in o?Object.defineProperty(o,a,{value:c,enumerable:!0,configurable:!0,writable:!0}):o[a]=c,o}function Tn(o,a){return(function(c){if(Array.isArray(c))return c})(o)||(function(c,d){var m=c==null?null:typeof Symbol<"u"&&c[Symbol.iterator]||c["@@iterator"];if(m!=null){var k,E,S=[],_=!0,j=!1;try{for(m=m.call(c);!(_=(k=m.next()).done)&&(S.push(k.value),!d||S.length!==d);_=!0);}catch(D){j=!0,E=D}finally{try{_||m.return==null||m.return()}finally{if(j)throw E}}return S}})(o,a)||(function(c,d){if(c){if(typeof c=="string")return Gt(c,d);var m=Object.prototype.toString.call(c).slice(8,-1);return m==="Object"&&c.constructor&&(m=c.constructor.name),m==="Map"||m==="Set"?Array.from(c):m==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(m)?Gt(c,d):void 0}})(o,a)||(function(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)})()}function Gt(o,a){(a==null||a>o.length)&&(a=o.length);for(var c=0,d=Array(a);c<a;c++)d[c]=o[c];return d}Object.defineProperty(nr,"__esModule",{value:!0}),nr.default=void 0;var Ln=(function(){function o(d){(function(m,k){if(!(m instanceof k))throw new TypeError("Cannot call a class as a function")})(this,o),dr(this,"currentTarget",void 0),dr(this,"originalEvent",void 0),dr(this,"type",void 0),this.originalEvent=d,(0,Ve.default)(this,d)}var a,c;return a=o,(c=[{key:"preventOriginalDefault",value:function(){this.originalEvent.preventDefault()}},{key:"stopPropagation",value:function(){this.originalEvent.stopPropagation()}},{key:"stopImmediatePropagation",value:function(){this.originalEvent.stopImmediatePropagation()}}])&&En(a.prototype,c),Object.defineProperty(a,"prototype",{writable:!1}),o})();function gn(o){if(!h.default.object(o))return{capture:!!o,passive:!1};var a=(0,ee.default)({},o);return a.capture=!!o.capture,a.passive=!!o.passive,a}var Vn={id:"events",install:function(o){var a,c=[],d={},m=[],k={add:E,remove:S,addDelegate:function(D,Y,ae,fe,ie){var Oe=gn(ie);if(!d[ae]){d[ae]=[];for(var We=0;We<m.length;We++){var Me=m[We];E(Me,ae,_),E(Me,ae,j,!0)}}var Qe=d[ae],st=Te.find(Qe,(function(_t){return _t.selector===D&&_t.context===Y}));st||(st={selector:D,context:Y,listeners:[]},Qe.push(st)),st.listeners.push([fe,Oe])},removeDelegate:function(D,Y,ae,fe,ie){var Oe,We=gn(ie),Me=d[ae],Qe=!1;if(Me)for(Oe=Me.length-1;Oe>=0;Oe--){var st=Me[Oe];if(st.selector===D&&st.context===Y){for(var _t=st.listeners,jt=_t.length-1;jt>=0;jt--){var Xt=Tn(_t[jt],2),At=Xt[0],Wt=Xt[1],Xn=Wt.capture,kr=Wt.passive;if(At===fe&&Xn===We.capture&&kr===We.passive){_t.splice(jt,1),_t.length||(Me.splice(Oe,1),S(Y,ae,_),S(Y,ae,j,!0)),Qe=!0;break}}if(Qe)break}}},delegateListener:_,delegateUseCapture:j,delegatedEvents:d,documents:m,targets:c,supportsOptions:!1,supportsPassive:!1};function E(D,Y,ae,fe){var ie=gn(fe),Oe=Te.find(c,(function(We){return We.eventTarget===D}));Oe||(Oe={eventTarget:D,events:{}},c.push(Oe)),Oe.events[Y]||(Oe.events[Y]=[]),D.addEventListener&&!Te.contains(Oe.events[Y],ae)&&(D.addEventListener(Y,ae,k.supportsOptions?ie:ie.capture),Oe.events[Y].push(ae))}function S(D,Y,ae,fe){var ie=gn(fe),Oe=Te.findIndex(c,(function(jt){return jt.eventTarget===D})),We=c[Oe];if(We&&We.events)if(Y!=="all"){var Me=!1,Qe=We.events[Y];if(Qe){if(ae==="all"){for(var st=Qe.length-1;st>=0;st--)S(D,Y,Qe[st],ie);return}for(var _t=0;_t<Qe.length;_t++)if(Qe[_t]===ae){D.removeEventListener(Y,ae,k.supportsOptions?ie:ie.capture),Qe.splice(_t,1),Qe.length===0&&(delete We.events[Y],Me=!0);break}}Me&&!Object.keys(We.events).length&&c.splice(Oe,1)}else for(Y in We.events)We.events.hasOwnProperty(Y)&&S(D,Y,"all")}function _(D,Y){for(var ae=gn(Y),fe=new Ln(D),ie=d[D.type],Oe=Tn(ve.getEventTargets(D),1)[0],We=Oe;h.default.element(We);){for(var Me=0;Me<ie.length;Me++){var Qe=ie[Me],st=Qe.selector,_t=Qe.context;if(G.matchesSelector(We,st)&&G.nodeContains(_t,Oe)&&G.nodeContains(_t,We)){var jt=Qe.listeners;fe.currentTarget=We;for(var Xt=0;Xt<jt.length;Xt++){var At=Tn(jt[Xt],2),Wt=At[0],Xn=At[1],kr=Xn.capture,Rs=Xn.passive;kr===ae.capture&&Rs===ae.passive&&Wt(fe)}}}We=G.parentNode(We)}}function j(D){return _(D,!0)}return(a=o.document)==null||a.createElement("div").addEventListener("test",null,{get capture(){return k.supportsOptions=!0},get passive(){return k.supportsPassive=!0}}),o.events=k,k}};nr.default=Vn;var gt={};Object.defineProperty(gt,"__esModule",{value:!0}),gt.default=void 0;var Ot={methodOrder:["simulationResume","mouseOrPen","hasPointer","idle"],search:function(o){for(var a=0;a<Ot.methodOrder.length;a++){var c;c=Ot.methodOrder[a];var d=Ot[c](o);if(d)return d}return null},simulationResume:function(o){var a=o.pointerType,c=o.eventType,d=o.eventTarget,m=o.scope;if(!/down|start/i.test(c))return null;for(var k=0;k<m.interactions.list.length;k++){var E=m.interactions.list[k],S=d;if(E.simulation&&E.simulation.allowResume&&E.pointerType===a)for(;S;){if(S===E.element)return E;S=G.parentNode(S)}}return null},mouseOrPen:function(o){var a,c=o.pointerId,d=o.pointerType,m=o.eventType,k=o.scope;if(d!=="mouse"&&d!=="pen")return null;for(var E=0;E<k.interactions.list.length;E++){var S=k.interactions.list[E];if(S.pointerType===d){if(S.simulation&&!an(S,c))continue;if(S.interacting())return S;a||(a=S)}}if(a)return a;for(var _=0;_<k.interactions.list.length;_++){var j=k.interactions.list[_];if(!(j.pointerType!==d||/down/i.test(m)&&j.simulation))return j}return null},hasPointer:function(o){for(var a=o.pointerId,c=o.scope,d=0;d<c.interactions.list.length;d++){var m=c.interactions.list[d];if(an(m,a))return m}return null},idle:function(o){for(var a=o.pointerType,c=o.scope,d=0;d<c.interactions.list.length;d++){var m=c.interactions.list[d];if(m.pointers.length===1){var k=m.interactable;if(k&&(!k.options.gesture||!k.options.gesture.enabled))continue}else if(m.pointers.length>=2)continue;if(!m.interacting()&&a===m.pointerType)return m}return null}};function an(o,a){return o.pointers.some((function(c){return c.id===a}))}var Rn=Ot;gt.default=Rn;var Kt={};function xn(o){return xn=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(a){return typeof a}:function(a){return a&&typeof Symbol=="function"&&a.constructor===Symbol&&a!==Symbol.prototype?"symbol":typeof a},xn(o)}function vr(o,a){return(function(c){if(Array.isArray(c))return c})(o)||(function(c,d){var m=c==null?null:typeof Symbol<"u"&&c[Symbol.iterator]||c["@@iterator"];if(m!=null){var k,E,S=[],_=!0,j=!1;try{for(m=m.call(c);!(_=(k=m.next()).done)&&(S.push(k.value),!d||S.length!==d);_=!0);}catch(D){j=!0,E=D}finally{try{_||m.return==null||m.return()}finally{if(j)throw E}}return S}})(o,a)||(function(c,d){if(c){if(typeof c=="string")return ti(c,d);var m=Object.prototype.toString.call(c).slice(8,-1);return m==="Object"&&c.constructor&&(m=c.constructor.name),m==="Map"||m==="Set"?Array.from(c):m==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(m)?ti(c,d):void 0}})(o,a)||(function(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)})()}function ti(o,a){(a==null||a>o.length)&&(a=o.length);for(var c=0,d=Array(a);c<a;c++)d[c]=o[c];return d}function Ss(o,a){if(!(o instanceof a))throw new TypeError("Cannot call a class as a function")}function Cs(o,a){for(var c=0;c<a.length;c++){var d=a[c];d.enumerable=d.enumerable||!1,d.configurable=!0,"value"in d&&(d.writable=!0),Object.defineProperty(o,d.key,d)}}function oo(o,a){return oo=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(c,d){return c.__proto__=d,c},oo(o,a)}function Si(o,a){if(a&&(xn(a)==="object"||typeof a=="function"))return a;if(a!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return(function(c){if(c===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return c})(o)}function Ci(o){return Ci=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(a){return a.__proto__||Object.getPrototypeOf(a)},Ci(o)}Object.defineProperty(Kt,"__esModule",{value:!0}),Kt.default=void 0;var so=["pointerDown","pointerMove","pointerUp","updatePointer","removePointer","windowBlur"];function Go(o,a){return function(c){var d=a.interactions.list,m=ve.getPointerType(c),k=vr(ve.getEventTargets(c),2),E=k[0],S=k[1],_=[];if(/^touch/.test(c.type)){a.prevTouchTime=a.now();for(var j=0;j<c.changedTouches.length;j++){var D=c.changedTouches[j],Y={pointer:D,pointerId:ve.getPointerId(D),pointerType:m,eventType:c.type,eventTarget:E,curEventTarget:S,scope:a},ae=Lr(Y);_.push([Y.pointer,Y.eventTarget,Y.curEventTarget,ae])}}else{var fe=!1;if(!$.default.supportsPointerEvent&&/mouse/.test(c.type)){for(var ie=0;ie<d.length&&!fe;ie++)fe=d[ie].pointerType!=="mouse"&&d[ie].pointerIsDown;fe=fe||a.now()-a.prevTouchTime<500||c.timeStamp===0}if(!fe){var Oe={pointer:c,pointerId:ve.getPointerId(c),pointerType:m,eventType:c.type,curEventTarget:S,eventTarget:E,scope:a},We=Lr(Oe);_.push([Oe.pointer,Oe.eventTarget,Oe.curEventTarget,We])}}for(var Me=0;Me<_.length;Me++){var Qe=vr(_[Me],4),st=Qe[0],_t=Qe[1],jt=Qe[2];Qe[3][o](st,c,_t,jt)}}}function Lr(o){var a=o.pointerType,c=o.scope,d={interaction:gt.default.search(o),searchDetails:o};return c.fire("interactions:find",d),d.interaction||c.interactions.new({pointerType:a})}function ao(o,a){var c=o.doc,d=o.scope,m=o.options,k=d.interactions.docEvents,E=d.events,S=E[a];for(var _ in d.browser.isIOS&&!m.events&&(m.events={passive:!1}),E.delegatedEvents)S(c,_,E.delegateListener),S(c,_,E.delegateUseCapture,!0);for(var j=m&&m.events,D=0;D<k.length;D++){var Y=k[D];S(c,Y.type,Y.listener,j)}}var lo={id:"core/interactions",install:function(o){for(var a={},c=0;c<so.length;c++){var d=so[c];a[d]=Go(d,o)}var m,k=$.default.pEventTypes;function E(){for(var S=0;S<o.interactions.list.length;S++){var _=o.interactions.list[S];if(_.pointerIsDown&&_.pointerType==="touch"&&!_._interacting)for(var j=function(){var Y=_.pointers[D];o.documents.some((function(ae){var fe=ae.doc;return(0,G.nodeContains)(fe,Y.downTarget)}))||_.removePointer(Y.pointer,Y.event)},D=0;D<_.pointers.length;D++)j()}}(m=z.default.PointerEvent?[{type:k.down,listener:E},{type:k.down,listener:a.pointerDown},{type:k.move,listener:a.pointerMove},{type:k.up,listener:a.pointerUp},{type:k.cancel,listener:a.pointerUp}]:[{type:"mousedown",listener:a.pointerDown},{type:"mousemove",listener:a.pointerMove},{type:"mouseup",listener:a.pointerUp},{type:"touchstart",listener:E},{type:"touchstart",listener:a.pointerDown},{type:"touchmove",listener:a.pointerMove},{type:"touchend",listener:a.pointerUp},{type:"touchcancel",listener:a.pointerUp}]).push({type:"blur",listener:function(S){for(var _=0;_<o.interactions.list.length;_++)o.interactions.list[_].documentBlur(S)}}),o.prevTouchTime=0,o.Interaction=(function(S){(function(ie,Oe){if(typeof Oe!="function"&&Oe!==null)throw new TypeError("Super expression must either be null or a function");ie.prototype=Object.create(Oe&&Oe.prototype,{constructor:{value:ie,writable:!0,configurable:!0}}),Object.defineProperty(ie,"prototype",{writable:!1}),Oe&&oo(ie,Oe)})(fe,S);var _,j,D,Y,ae=(D=fe,Y=(function(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch{return!1}})(),function(){var ie,Oe=Ci(D);if(Y){var We=Ci(this).constructor;ie=Reflect.construct(Oe,arguments,We)}else ie=Oe.apply(this,arguments);return Si(this,ie)});function fe(){return Ss(this,fe),ae.apply(this,arguments)}return _=fe,(j=[{key:"pointerMoveTolerance",get:function(){return o.interactions.pointerMoveTolerance},set:function(ie){o.interactions.pointerMoveTolerance=ie}},{key:"_now",value:function(){return o.now()}}])&&Cs(_.prototype,j),Object.defineProperty(_,"prototype",{writable:!1}),fe})(yn.default),o.interactions={list:[],new:function(S){S.scopeFire=function(j,D){return o.fire(j,D)};var _=new o.Interaction(S);return o.interactions.list.push(_),_},listeners:a,docEvents:m,pointerMoveTolerance:1},o.usePlugin(qn.default)},listeners:{"scope:add-document":function(o){return ao(o,"add")},"scope:remove-document":function(o){return ao(o,"remove")},"interactable:unset":function(o,a){for(var c=o.interactable,d=a.interactions.list.length-1;d>=0;d--){var m=a.interactions.list[d];m.interactable===c&&(m.stop(),a.fire("interactions:destroy",{interaction:m}),m.destroy(),a.interactions.list.length>2&&a.interactions.list.splice(d,1))}}},onDocSignal:ao,doOnInteractions:Go,methodNames:so},rr=lo;Kt.default=rr;var $n={};function _i(o){return _i=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(a){return typeof a}:function(a){return a&&typeof Symbol=="function"&&a.constructor===Symbol&&a!==Symbol.prototype?"symbol":typeof a},_i(o)}function Rr(){return Rr=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(o,a,c){var d=Xo(o,a);if(d){var m=Object.getOwnPropertyDescriptor(d,a);return m.get?m.get.call(arguments.length<3?o:c):m.value}},Rr.apply(this,arguments)}function Xo(o,a){for(;!Object.prototype.hasOwnProperty.call(o,a)&&(o=zn(o))!==null;);return o}function uo(o,a){return uo=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(c,d){return c.__proto__=d,c},uo(o,a)}function Ut(o,a){if(a&&(_i(a)==="object"||typeof a=="function"))return a;if(a!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return(function(c){if(c===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return c})(o)}function zn(o){return zn=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(a){return a.__proto__||Object.getPrototypeOf(a)},zn(o)}function Bn(o,a){if(!(o instanceof a))throw new TypeError("Cannot call a class as a function")}function Fn(o,a){for(var c=0;c<a.length;c++){var d=a[c];d.enumerable=d.enumerable||!1,d.configurable=!0,"value"in d&&(d.writable=!0),Object.defineProperty(o,d.key,d)}}function Pi(o,a,c){return a&&Fn(o.prototype,a),Object.defineProperty(o,"prototype",{writable:!1}),o}function cn(o,a,c){return a in o?Object.defineProperty(o,a,{value:c,enumerable:!0,configurable:!0,writable:!0}):o[a]=c,o}Object.defineProperty($n,"__esModule",{value:!0}),$n.Scope=void 0,$n.initScope=Zo;var _s=(function(){function o(){var a=this;Bn(this,o),cn(this,"id","__interact_scope_".concat(Math.floor(100*Math.random()))),cn(this,"isInitialized",!1),cn(this,"listenerMaps",[]),cn(this,"browser",$.default),cn(this,"defaults",(0,Nn.default)(Ar.defaults)),cn(this,"Eventable",Ge.Eventable),cn(this,"actions",{map:{},phases:{start:!0,move:!0,end:!0},methodDict:{},phaselessTypes:{}}),cn(this,"interactStatic",(0,Lt.createInteractStatic)(this)),cn(this,"InteractEvent",Jr.InteractEvent),cn(this,"Interactable",void 0),cn(this,"interactables",new cr.InteractableSet(this)),cn(this,"_win",void 0),cn(this,"document",void 0),cn(this,"window",void 0),cn(this,"documents",[]),cn(this,"_plugins",{list:[],map:{}}),cn(this,"onWindowUnload",(function(d){return a.removeDocument(d.target)}));var c=this;this.Interactable=(function(d){(function(_,j){if(typeof j!="function"&&j!==null)throw new TypeError("Super expression must either be null or a function");_.prototype=Object.create(j&&j.prototype,{constructor:{value:_,writable:!0,configurable:!0}}),Object.defineProperty(_,"prototype",{writable:!1}),j&&uo(_,j)})(S,d);var m,k,E=(m=S,k=(function(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch{return!1}})(),function(){var _,j=zn(m);if(k){var D=zn(this).constructor;_=Reflect.construct(j,arguments,D)}else _=j.apply(this,arguments);return Ut(this,_)});function S(){return Bn(this,S),E.apply(this,arguments)}return Pi(S,[{key:"_defaults",get:function(){return c.defaults}},{key:"set",value:function(_){return Rr(zn(S.prototype),"set",this).call(this,_),c.fire("interactable:set",{options:_,interactable:this}),this}},{key:"unset",value:function(){Rr(zn(S.prototype),"unset",this).call(this);var _=c.interactables.list.indexOf(this);_<0||(Rr(zn(S.prototype),"unset",this).call(this),c.interactables.list.splice(_,1),c.fire("interactable:unset",{interactable:this}))}}]),S})(ht.Interactable)}return Pi(o,[{key:"addListeners",value:function(a,c){this.listenerMaps.push({id:c,map:a})}},{key:"fire",value:function(a,c){for(var d=0;d<this.listenerMaps.length;d++){var m=this.listenerMaps[d].map[a];if(m&&m(c,this,a)===!1)return!1}}},{key:"init",value:function(a){return this.isInitialized?this:Zo(this,a)}},{key:"pluginIsInstalled",value:function(a){return this._plugins.map[a.id]||this._plugins.list.indexOf(a)!==-1}},{key:"usePlugin",value:function(a,c){if(!this.isInitialized)return this;if(this.pluginIsInstalled(a))return this;if(a.id&&(this._plugins.map[a.id]=a),this._plugins.list.push(a),a.install&&a.install(this,c),a.listeners&&a.before){for(var d=0,m=this.listenerMaps.length,k=a.before.reduce((function(S,_){return S[_]=!0,S[co(_)]=!0,S}),{});d<m;d++){var E=this.listenerMaps[d].id;if(k[E]||k[co(E)])break}this.listenerMaps.splice(d,0,{id:a.id,map:a.listeners})}else a.listeners&&this.listenerMaps.push({id:a.id,map:a.listeners});return this}},{key:"addDocument",value:function(a,c){if(this.getDocIndex(a)!==-1)return!1;var d=n.getWindow(a);c=c?(0,ee.default)({},c):{},this.documents.push({doc:a,options:c}),this.events.documents.push(a),a!==this.document&&this.events.add(d,"unload",this.onWindowUnload),this.fire("scope:add-document",{doc:a,window:d,scope:this,options:c})}},{key:"removeDocument",value:function(a){var c=this.getDocIndex(a),d=n.getWindow(a),m=this.documents[c].options;this.events.remove(d,"unload",this.onWindowUnload),this.documents.splice(c,1),this.events.documents.splice(c,1),this.fire("scope:remove-document",{doc:a,window:d,scope:this,options:m})}},{key:"getDocIndex",value:function(a){for(var c=0;c<this.documents.length;c++)if(this.documents[c].doc===a)return c;return-1}},{key:"getDocOptions",value:function(a){var c=this.getDocIndex(a);return c===-1?null:this.documents[c].options}},{key:"now",value:function(){return(this.window.Date||Date).now()}}]),o})();function Zo(o,a){return o.isInitialized=!0,h.default.window(a)&&n.init(a),z.default.init(a),$.default.init(a),bn.default.init(a),o.window=a,o.document=a.document,o.usePlugin(Kt.default),o.usePlugin(nr.default),o}function co(o){return o&&o.replace(/\/.*$/,"")}$n.Scope=_s;var Jt={};Object.defineProperty(Jt,"__esModule",{value:!0}),Jt.default=void 0;var Ei=new $n.Scope,Yo=Ei.interactStatic;Jt.default=Yo;var Ti=typeof globalThis<"u"?globalThis:typeof window<"u"?window:void 0;Ei.init(Ti);var br={};Object.defineProperty(br,"__esModule",{value:!0}),br.default=void 0,br.default=function(){};var $r={};Object.defineProperty($r,"__esModule",{value:!0}),$r.default=void 0,$r.default=function(){};var yr={};function Oi(o,a){return(function(c){if(Array.isArray(c))return c})(o)||(function(c,d){var m=c==null?null:typeof Symbol<"u"&&c[Symbol.iterator]||c["@@iterator"];if(m!=null){var k,E,S=[],_=!0,j=!1;try{for(m=m.call(c);!(_=(k=m.next()).done)&&(S.push(k.value),!d||S.length!==d);_=!0);}catch(D){j=!0,E=D}finally{try{_||m.return==null||m.return()}finally{if(j)throw E}}return S}})(o,a)||(function(c,d){if(c){if(typeof c=="string")return Ai(c,d);var m=Object.prototype.toString.call(c).slice(8,-1);return m==="Object"&&c.constructor&&(m=c.constructor.name),m==="Map"||m==="Set"?Array.from(c):m==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(m)?Ai(c,d):void 0}})(o,a)||(function(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)})()}function Ai(o,a){(a==null||a>o.length)&&(a=o.length);for(var c=0,d=Array(a);c<a;c++)d[c]=o[c];return d}Object.defineProperty(yr,"__esModule",{value:!0}),yr.default=void 0,yr.default=function(o){var a=[["x","y"],["left","top"],["right","bottom"],["width","height"]].filter((function(d){var m=Oi(d,2),k=m[0],E=m[1];return k in o||E in o})),c=function(d,m){for(var k=o.range,E=o.limits,S=E===void 0?{left:-1/0,right:1/0,top:-1/0,bottom:1/0}:E,_=o.offset,j=_===void 0?{x:0,y:0}:_,D={range:k,grid:o,x:null,y:null},Y=0;Y<a.length;Y++){var ae=Oi(a[Y],2),fe=ae[0],ie=ae[1],Oe=Math.round((d-j.x)/o[fe]),We=Math.round((m-j.y)/o[ie]);D[fe]=Math.max(S.left,Math.min(S.right,Oe*o[fe]+j.x)),D[ie]=Math.max(S.top,Math.min(S.bottom,We*o[ie]+j.y))}return D};return c.grid=o,c.coordFields=a,c};var M={};Object.defineProperty(M,"__esModule",{value:!0}),Object.defineProperty(M,"edgeTarget",{enumerable:!0,get:function(){return br.default}}),Object.defineProperty(M,"elements",{enumerable:!0,get:function(){return $r.default}}),Object.defineProperty(M,"grid",{enumerable:!0,get:function(){return yr.default}});var H={};Object.defineProperty(H,"__esModule",{value:!0}),H.default=void 0;var Q={id:"snappers",install:function(o){var a=o.interactStatic;a.snappers=(0,ee.default)(a.snappers||{},M),a.createSnapGrid=a.snappers.grid}},ye=Q;H.default=ye;var te={};function Ce(o,a){var c=Object.keys(o);if(Object.getOwnPropertySymbols){var d=Object.getOwnPropertySymbols(o);a&&(d=d.filter((function(m){return Object.getOwnPropertyDescriptor(o,m).enumerable}))),c.push.apply(c,d)}return c}function Ee(o){for(var a=1;a<arguments.length;a++){var c=arguments[a]!=null?arguments[a]:{};a%2?Ce(Object(c),!0).forEach((function(d){$e(o,d,c[d])})):Object.getOwnPropertyDescriptors?Object.defineProperties(o,Object.getOwnPropertyDescriptors(c)):Ce(Object(c)).forEach((function(d){Object.defineProperty(o,d,Object.getOwnPropertyDescriptor(c,d))}))}return o}function $e(o,a,c){return a in o?Object.defineProperty(o,a,{value:c,enumerable:!0,configurable:!0,writable:!0}):o[a]=c,o}Object.defineProperty(te,"__esModule",{value:!0}),te.default=te.aspectRatio=void 0;var qe={start:function(o){var a=o.state,c=o.rect,d=o.edges,m=o.pageCoords,k=a.options,E=k.ratio,S=k.enabled,_=a.options,j=_.equalDelta,D=_.modifiers;E==="preserve"&&(E=c.width/c.height),a.startCoords=(0,ee.default)({},m),a.startRect=(0,ee.default)({},c),a.ratio=E,a.equalDelta=j;var Y=a.linkedEdges={top:d.top||d.left&&!d.bottom,left:d.left||d.top&&!d.right,bottom:d.bottom||d.right&&!d.top,right:d.right||d.bottom&&!d.left};if(a.xIsPrimaryAxis=!(!d.left&&!d.right),a.equalDelta){var ae=(Y.left?1:-1)*(Y.top?1:-1);a.edgeSign={x:ae,y:ae}}else a.edgeSign={x:Y.left?-1:1,y:Y.top?-1:1};if(S!==!1&&(0,ee.default)(d,Y),D!=null&&D.length){var fe=new pr.default(o.interaction);fe.copyFrom(o.interaction.modification),fe.prepareStates(D),a.subModification=fe,fe.startAll(Ee({},o))}},set:function(o){var a=o.state,c=o.rect,d=o.coords,m=a.linkedEdges,k=(0,ee.default)({},d),E=a.equalDelta?mt:vt;if((0,ee.default)(o.edges,m),E(a,a.xIsPrimaryAxis,d,c),!a.subModification)return null;var S=(0,ee.default)({},c);(0,U.addEdges)(m,S,{x:d.x-k.x,y:d.y-k.y});var _=a.subModification.setAll(Ee(Ee({},o),{},{rect:S,edges:m,pageCoords:d,prevCoords:d,prevRect:S})),j=_.delta;return _.changed&&(E(a,Math.abs(j.x)>Math.abs(j.y),_.coords,_.rect),(0,ee.default)(d,_.coords)),_.eventProps},defaults:{ratio:"preserve",equalDelta:!1,modifiers:[],enabled:!1}};function mt(o,a,c){var d=o.startCoords,m=o.edgeSign;a?c.y=d.y+(c.x-d.x)*m.y:c.x=d.x+(c.y-d.y)*m.x}function vt(o,a,c,d){var m=o.startRect,k=o.startCoords,E=o.ratio,S=o.edgeSign;if(a){var _=d.width/E;c.y=k.y+(_-m.height)*S.y}else{var j=d.height*E;c.x=k.x+(j-m.width)*S.x}}te.aspectRatio=qe;var ft=(0,tn.makeModifier)(qe,"aspectRatio");te.default=ft;var St={};Object.defineProperty(St,"__esModule",{value:!0}),St.default=void 0;var Qt=function(){};Qt._defaults={};var yt=Qt;St.default=yt;var nn={};Object.defineProperty(nn,"__esModule",{value:!0}),Object.defineProperty(nn,"default",{enumerable:!0,get:function(){return St.default}});var It={};function mn(o,a,c){return h.default.func(o)?U.resolveRectLike(o,a.interactable,a.element,[c.x,c.y,a]):U.resolveRectLike(o,a.interactable,a.element)}Object.defineProperty(It,"__esModule",{value:!0}),It.default=void 0,It.getRestrictionRect=mn,It.restrict=void 0;var Dt={start:function(o){var a=o.rect,c=o.startOffset,d=o.state,m=o.interaction,k=o.pageCoords,E=d.options,S=E.elementRect,_=(0,ee.default)({left:0,top:0,right:0,bottom:0},E.offset||{});if(a&&S){var j=mn(E.restriction,m,k);if(j){var D=j.right-j.left-a.width,Y=j.bottom-j.top-a.height;D<0&&(_.left+=D,_.right+=D),Y<0&&(_.top+=Y,_.bottom+=Y)}_.left+=c.left-a.width*S.left,_.top+=c.top-a.height*S.top,_.right+=c.right-a.width*(1-S.right),_.bottom+=c.bottom-a.height*(1-S.bottom)}d.offset=_},set:function(o){var a=o.coords,c=o.interaction,d=o.state,m=d.options,k=d.offset,E=mn(m.restriction,c,a);if(E){var S=U.xywhToTlbr(E);a.x=Math.max(Math.min(S.right-k.right,a.x),S.left+k.left),a.y=Math.max(Math.min(S.bottom-k.bottom,a.y),S.top+k.top)}},defaults:{restriction:null,elementRect:null,offset:null,endOnly:!1,enabled:!1}};It.restrict=Dt;var Gn=(0,tn.makeModifier)(Dt,"restrict");It.default=Gn;var qt={};Object.defineProperty(qt,"__esModule",{value:!0}),qt.restrictEdges=qt.default=void 0;var rn={top:1/0,left:1/0,bottom:-1/0,right:-1/0},Dn={top:-1/0,left:-1/0,bottom:1/0,right:1/0};function ni(o,a){for(var c=["top","left","bottom","right"],d=0;d<c.length;d++){var m=c[d];m in o||(o[m]=a[m])}return o}var ho={noInner:rn,noOuter:Dn,start:function(o){var a,c=o.interaction,d=o.startOffset,m=o.state,k=m.options;if(k){var E=(0,It.getRestrictionRect)(k.offset,c,c.coords.start.page);a=U.rectToXY(E)}a=a||{x:0,y:0},m.offset={top:a.y+d.top,left:a.x+d.left,bottom:a.y-d.bottom,right:a.x-d.right}},set:function(o){var a=o.coords,c=o.edges,d=o.interaction,m=o.state,k=m.offset,E=m.options;if(c){var S=(0,ee.default)({},a),_=(0,It.getRestrictionRect)(E.inner,d,S)||{},j=(0,It.getRestrictionRect)(E.outer,d,S)||{};ni(_,rn),ni(j,Dn),c.top?a.y=Math.min(Math.max(j.top+k.top,S.y),_.top+k.top):c.bottom&&(a.y=Math.max(Math.min(j.bottom+k.bottom,S.y),_.bottom+k.bottom)),c.left?a.x=Math.min(Math.max(j.left+k.left,S.x),_.left+k.left):c.right&&(a.x=Math.max(Math.min(j.right+k.right,S.x),_.right+k.right))}},defaults:{inner:null,outer:null,offset:null,endOnly:!1,enabled:!1}};qt.restrictEdges=ho;var Ko=(0,tn.makeModifier)(ho,"restrictEdges");qt.default=Ko;var jr={};Object.defineProperty(jr,"__esModule",{value:!0}),jr.restrictRect=jr.default=void 0;var nd=(0,ee.default)({get elementRect(){return{top:0,left:0,bottom:1,right:1}},set elementRect(o){}},It.restrict.defaults),Aa={start:It.restrict.start,set:It.restrict.set,defaults:nd};jr.restrictRect=Aa;var rd=(0,tn.makeModifier)(Aa,"restrictRect");jr.default=rd;var Mi={};Object.defineProperty(Mi,"__esModule",{value:!0}),Mi.restrictSize=Mi.default=void 0;var id={width:-1/0,height:-1/0},od={width:1/0,height:1/0},Ma={start:function(o){return qt.restrictEdges.start(o)},set:function(o){var a=o.interaction,c=o.state,d=o.rect,m=o.edges,k=c.options;if(m){var E=U.tlbrToXywh((0,It.getRestrictionRect)(k.min,a,o.coords))||id,S=U.tlbrToXywh((0,It.getRestrictionRect)(k.max,a,o.coords))||od;c.options={endOnly:k.endOnly,inner:(0,ee.default)({},qt.restrictEdges.noInner),outer:(0,ee.default)({},qt.restrictEdges.noOuter)},m.top?(c.options.inner.top=d.bottom-E.height,c.options.outer.top=d.bottom-S.height):m.bottom&&(c.options.inner.bottom=d.top+E.height,c.options.outer.bottom=d.top+S.height),m.left?(c.options.inner.left=d.right-E.width,c.options.outer.left=d.right-S.width):m.right&&(c.options.inner.right=d.left+E.width,c.options.outer.right=d.left+S.width),qt.restrictEdges.set(o),c.options=k}},defaults:{min:null,max:null,endOnly:!1,enabled:!1}};Mi.restrictSize=Ma;var sd=(0,tn.makeModifier)(Ma,"restrictSize");Mi.default=sd;var Ps={};Object.defineProperty(Ps,"__esModule",{value:!0}),Object.defineProperty(Ps,"default",{enumerable:!0,get:function(){return St.default}});var Br={};Object.defineProperty(Br,"__esModule",{value:!0}),Br.snap=Br.default=void 0;var Ia={start:function(o){var a,c=o.interaction,d=o.interactable,m=o.element,k=o.rect,E=o.state,S=o.startOffset,_=E.options,j=_.offsetWithOrigin?(function(ae){var fe=ae.interaction.element;return(0,U.rectToXY)((0,U.resolveRectLike)(ae.state.options.origin,null,null,[fe]))||(0,pe.default)(ae.interactable,fe,ae.interaction.prepared.name)})(o):{x:0,y:0};if(_.offset==="startCoords")a={x:c.coords.start.page.x,y:c.coords.start.page.y};else{var D=(0,U.resolveRectLike)(_.offset,d,m,[c]);(a=(0,U.rectToXY)(D)||{x:0,y:0}).x+=j.x,a.y+=j.y}var Y=_.relativePoints;E.offsets=k&&Y&&Y.length?Y.map((function(ae,fe){return{index:fe,relativePoint:ae,x:S.left-k.width*ae.x+a.x,y:S.top-k.height*ae.y+a.y}})):[{index:0,relativePoint:null,x:a.x,y:a.y}]},set:function(o){var a=o.interaction,c=o.coords,d=o.state,m=d.options,k=d.offsets,E=(0,pe.default)(a.interactable,a.element,a.prepared.name),S=(0,ee.default)({},c),_=[];m.offsetWithOrigin||(S.x-=E.x,S.y-=E.y);for(var j=0;j<k.length;j++)for(var D=k[j],Y=S.x-D.x,ae=S.y-D.y,fe=0,ie=m.targets.length;fe<ie;fe++){var Oe,We=m.targets[fe];(Oe=h.default.func(We)?We(Y,ae,a._proxy,D,fe):We)&&_.push({x:(h.default.number(Oe.x)?Oe.x:Y)+D.x,y:(h.default.number(Oe.y)?Oe.y:ae)+D.y,range:h.default.number(Oe.range)?Oe.range:m.range,source:We,index:fe,offset:D})}for(var Me={target:null,inRange:!1,distance:0,range:0,delta:{x:0,y:0}},Qe=0;Qe<_.length;Qe++){var st=_[Qe],_t=st.range,jt=st.x-S.x,Xt=st.y-S.y,At=(0,tt.default)(jt,Xt),Wt=At<=_t;_t===1/0&&Me.inRange&&Me.range!==1/0&&(Wt=!1),Me.target&&!(Wt?Me.inRange&&_t!==1/0?At/_t<Me.distance/Me.range:_t===1/0&&Me.range!==1/0||At<Me.distance:!Me.inRange&&At<Me.distance)||(Me.target=st,Me.distance=At,Me.range=_t,Me.inRange=Wt,Me.delta.x=jt,Me.delta.y=Xt)}return Me.inRange&&(c.x=Me.target.x,c.y=Me.target.y),d.closest=Me,Me},defaults:{range:1/0,targets:null,offset:null,offsetWithOrigin:!0,origin:null,relativePoints:null,endOnly:!1,enabled:!1}};Br.snap=Ia;var ad=(0,tn.makeModifier)(Ia,"snap");Br.default=ad;var wr={};function La(o,a){(a==null||a>o.length)&&(a=o.length);for(var c=0,d=Array(a);c<a;c++)d[c]=o[c];return d}Object.defineProperty(wr,"__esModule",{value:!0}),wr.snapSize=wr.default=void 0;var Ra={start:function(o){var a=o.state,c=o.edges,d=a.options;if(!c)return null;o.state={options:{targets:null,relativePoints:[{x:c.left?0:1,y:c.top?0:1}],offset:d.offset||"self",origin:{x:0,y:0},range:d.range}},a.targetFields=a.targetFields||[["width","height"],["x","y"]],Br.snap.start(o),a.offsets=o.state.offsets,o.state=a},set:function(o){var a,c,d=o.interaction,m=o.state,k=o.coords,E=m.options,S=m.offsets,_={x:k.x-S[0].x,y:k.y-S[0].y};m.options=(0,ee.default)({},E),m.options.targets=[];for(var j=0;j<(E.targets||[]).length;j++){var D=(E.targets||[])[j],Y=void 0;if(Y=h.default.func(D)?D(_.x,_.y,d):D){for(var ae=0;ae<m.targetFields.length;ae++){var fe=(a=m.targetFields[ae],c=2,(function(Me){if(Array.isArray(Me))return Me})(a)||(function(Me,Qe){var st=Me==null?null:typeof Symbol<"u"&&Me[Symbol.iterator]||Me["@@iterator"];if(st!=null){var _t,jt,Xt=[],At=!0,Wt=!1;try{for(st=st.call(Me);!(At=(_t=st.next()).done)&&(Xt.push(_t.value),!Qe||Xt.length!==Qe);At=!0);}catch(Xn){Wt=!0,jt=Xn}finally{try{At||st.return==null||st.return()}finally{if(Wt)throw jt}}return Xt}})(a,c)||(function(Me,Qe){if(Me){if(typeof Me=="string")return La(Me,Qe);var st=Object.prototype.toString.call(Me).slice(8,-1);return st==="Object"&&Me.constructor&&(st=Me.constructor.name),st==="Map"||st==="Set"?Array.from(Me):st==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(st)?La(Me,Qe):void 0}})(a,c)||(function(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)})()),ie=fe[0],Oe=fe[1];if(ie in Y||Oe in Y){Y.x=Y[ie],Y.y=Y[Oe];break}}m.options.targets.push(Y)}}var We=Br.snap.set(o);return m.options=E,We},defaults:{range:1/0,targets:null,offset:null,endOnly:!1,enabled:!1}};wr.snapSize=Ra;var ld=(0,tn.makeModifier)(Ra,"snapSize");wr.default=ld;var Ii={};Object.defineProperty(Ii,"__esModule",{value:!0}),Ii.snapEdges=Ii.default=void 0;var $a={start:function(o){var a=o.edges;return a?(o.state.targetFields=o.state.targetFields||[[a.left?"left":"right",a.top?"top":"bottom"]],wr.snapSize.start(o)):null},set:wr.snapSize.set,defaults:(0,ee.default)((0,Nn.default)(wr.snapSize.defaults),{targets:null,range:null,offset:{x:0,y:0}})};Ii.snapEdges=$a;var ud=(0,tn.makeModifier)($a,"snapEdges");Ii.default=ud;var Es={};Object.defineProperty(Es,"__esModule",{value:!0}),Object.defineProperty(Es,"default",{enumerable:!0,get:function(){return St.default}});var Ts={};Object.defineProperty(Ts,"__esModule",{value:!0}),Object.defineProperty(Ts,"default",{enumerable:!0,get:function(){return St.default}});var Li={};Object.defineProperty(Li,"__esModule",{value:!0}),Li.default=void 0;var cd={aspectRatio:te.default,restrictEdges:qt.default,restrict:It.default,restrictRect:jr.default,restrictSize:Mi.default,snapEdges:Ii.default,snap:Br.default,snapSize:wr.default,spring:Es.default,avoid:nn.default,transform:Ts.default,rubberband:Ps.default};Li.default=cd;var fo={};Object.defineProperty(fo,"__esModule",{value:!0}),fo.default=void 0;var dd={id:"modifiers",install:function(o){var a=o.interactStatic;for(var c in o.usePlugin(tn.default),o.usePlugin(H.default),a.modifiers=Li.default,Li.default){var d=Li.default[c],m=d._defaults,k=d._methods;m._methods=k,o.defaults.perAction[c]=m}}},hd=dd;fo.default=hd;var ri={};function Os(o){return Os=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(a){return typeof a}:function(a){return a&&typeof Symbol=="function"&&a.constructor===Symbol&&a!==Symbol.prototype?"symbol":typeof a},Os(o)}function fd(o,a){for(var c=0;c<a.length;c++){var d=a[c];d.enumerable=d.enumerable||!1,d.configurable=!0,"value"in d&&(d.writable=!0),Object.defineProperty(o,d.key,d)}}function As(o,a){return As=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(c,d){return c.__proto__=d,c},As(o,a)}function pd(o,a){if(a&&(Os(a)==="object"||typeof a=="function"))return a;if(a!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return Ms(o)}function Ms(o){if(o===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return o}function Jo(o){return Jo=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(a){return a.__proto__||Object.getPrototypeOf(a)},Jo(o)}Object.defineProperty(ri,"__esModule",{value:!0}),ri.default=ri.PointerEvent=void 0;var gd=(function(o){(function(S,_){if(typeof _!="function"&&_!==null)throw new TypeError("Super expression must either be null or a function");S.prototype=Object.create(_&&_.prototype,{constructor:{value:S,writable:!0,configurable:!0}}),Object.defineProperty(S,"prototype",{writable:!1}),_&&As(S,_)})(E,o);var a,c,d,m,k=(d=E,m=(function(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch{return!1}})(),function(){var S,_=Jo(d);if(m){var j=Jo(this).constructor;S=Reflect.construct(_,arguments,j)}else S=_.apply(this,arguments);return pd(this,S)});function E(S,_,j,D,Y,ae){var fe;if((function(We,Me){if(!(We instanceof Me))throw new TypeError("Cannot call a class as a function")})(this,E),fe=k.call(this,Y),ve.pointerExtend(Ms(fe),j),j!==_&&ve.pointerExtend(Ms(fe),_),fe.timeStamp=ae,fe.originalEvent=j,fe.type=S,fe.pointerId=ve.getPointerId(_),fe.pointerType=ve.getPointerType(_),fe.target=D,fe.currentTarget=null,S==="tap"){var ie=Y.getPointerIndex(_);fe.dt=fe.timeStamp-Y.pointers[ie].downTime;var Oe=fe.timeStamp-Y.tapTime;fe.double=!!Y.prevTap&&Y.prevTap.type!=="doubletap"&&Y.prevTap.target===fe.target&&Oe<500}else S==="doubletap"&&(fe.dt=_.timeStamp-Y.tapTime,fe.double=!0);return fe}return a=E,(c=[{key:"_subtractOrigin",value:function(S){var _=S.x,j=S.y;return this.pageX-=_,this.pageY-=j,this.clientX-=_,this.clientY-=j,this}},{key:"_addOrigin",value:function(S){var _=S.x,j=S.y;return this.pageX+=_,this.pageY+=j,this.clientX+=_,this.clientY+=j,this}},{key:"preventDefault",value:function(){this.originalEvent.preventDefault()}}])&&fd(a.prototype,c),Object.defineProperty(a,"prototype",{writable:!1}),E})(Se.BaseEvent);ri.PointerEvent=ri.default=gd;var po={};Object.defineProperty(po,"__esModule",{value:!0}),po.default=void 0;var Qo={id:"pointer-events/base",before:["inertia","modifiers","auto-start","actions"],install:function(o){o.pointerEvents=Qo,o.defaults.actions.pointerEvents=Qo.defaults,(0,ee.default)(o.actions.phaselessTypes,Qo.types)},listeners:{"interactions:new":function(o){var a=o.interaction;a.prevTap=null,a.tapTime=0},"interactions:update-pointer":function(o){var a=o.down,c=o.pointerInfo;!a&&c.hold||(c.hold={duration:1/0,timeout:null})},"interactions:move":function(o,a){var c=o.interaction,d=o.pointer,m=o.event,k=o.eventTarget;o.duplicate||c.pointerIsDown&&!c.pointerWasMoved||(c.pointerIsDown&&Is(o),Dr({interaction:c,pointer:d,event:m,eventTarget:k,type:"move"},a))},"interactions:down":function(o,a){(function(c,d){for(var m=c.interaction,k=c.pointer,E=c.event,S=c.eventTarget,_=c.pointerIndex,j=m.pointers[_].hold,D=G.getPath(S),Y={interaction:m,pointer:k,event:E,eventTarget:S,type:"hold",targets:[],path:D,node:null},ae=0;ae<D.length;ae++){var fe=D[ae];Y.node=fe,d.fire("pointerEvents:collect-targets",Y)}if(Y.targets.length){for(var ie=1/0,Oe=0;Oe<Y.targets.length;Oe++){var We=Y.targets[Oe].eventable.options.holdDuration;We<ie&&(ie=We)}j.duration=ie,j.timeout=setTimeout((function(){Dr({interaction:m,eventTarget:S,pointer:k,event:E,type:"hold"},d)}),ie)}})(o,a),Dr(o,a)},"interactions:up":function(o,a){Is(o),Dr(o,a),(function(c,d){var m=c.interaction,k=c.pointer,E=c.event,S=c.eventTarget;m.pointerWasMoved||Dr({interaction:m,eventTarget:S,pointer:k,event:E,type:"tap"},d)})(o,a)},"interactions:cancel":function(o,a){Is(o),Dr(o,a)}},PointerEvent:ri.PointerEvent,fire:Dr,collectEventTargets:ja,defaults:{holdDuration:600,ignoreFrom:null,allowFrom:null,origin:{x:0,y:0}},types:{down:!0,move:!0,up:!0,cancel:!0,tap:!0,doubletap:!0,hold:!0}};function Dr(o,a){var c=o.interaction,d=o.pointer,m=o.event,k=o.eventTarget,E=o.type,S=o.targets,_=S===void 0?ja(o,a):S,j=new ri.PointerEvent(E,d,m,k,c,a.now());a.fire("pointerEvents:new",{pointerEvent:j});for(var D={interaction:c,pointer:d,event:m,eventTarget:k,targets:_,type:E,pointerEvent:j},Y=0;Y<_.length;Y++){var ae=_[Y];for(var fe in ae.props||{})j[fe]=ae.props[fe];var ie=(0,pe.default)(ae.eventable,ae.node);if(j._subtractOrigin(ie),j.eventable=ae.eventable,j.currentTarget=ae.node,ae.eventable.fire(j),j._addOrigin(ie),j.immediatePropagationStopped||j.propagationStopped&&Y+1<_.length&&_[Y+1].node!==j.currentTarget)break}if(a.fire("pointerEvents:fired",D),E==="tap"){var Oe=j.double?Dr({interaction:c,pointer:d,event:m,eventTarget:k,type:"doubletap"},a):j;c.prevTap=Oe,c.tapTime=Oe.timeStamp}return j}function ja(o,a){var c=o.interaction,d=o.pointer,m=o.event,k=o.eventTarget,E=o.type,S=c.getPointerIndex(d),_=c.pointers[S];if(E==="tap"&&(c.pointerWasMoved||!_||_.downTarget!==k))return[];for(var j=G.getPath(k),D={interaction:c,pointer:d,event:m,eventTarget:k,type:E,path:j,targets:[],node:null},Y=0;Y<j.length;Y++){var ae=j[Y];D.node=ae,a.fire("pointerEvents:collect-targets",D)}return E==="hold"&&(D.targets=D.targets.filter((function(fe){var ie;return fe.eventable.options.holdDuration===((ie=c.pointers[S])==null?void 0:ie.hold.duration)}))),D.targets}function Is(o){var a=o.interaction,c=o.pointerIndex,d=a.pointers[c].hold;d&&d.timeout&&(clearTimeout(d.timeout),d.timeout=null)}var md=Qo;po.default=md;var es={};function vd(o){var a=o.interaction;a.holdIntervalHandle&&(clearInterval(a.holdIntervalHandle),a.holdIntervalHandle=null)}Object.defineProperty(es,"__esModule",{value:!0}),es.default=void 0;var bd={id:"pointer-events/holdRepeat",install:function(o){o.usePlugin(po.default);var a=o.pointerEvents;a.defaults.holdRepeatInterval=0,a.types.holdrepeat=o.actions.phaselessTypes.holdrepeat=!0},listeners:["move","up","cancel","endall"].reduce((function(o,a){return o["pointerEvents:".concat(a)]=vd,o}),{"pointerEvents:new":function(o){var a=o.pointerEvent;a.type==="hold"&&(a.count=(a.count||0)+1)},"pointerEvents:fired":function(o,a){var c=o.interaction,d=o.pointerEvent,m=o.eventTarget,k=o.targets;if(d.type==="hold"&&k.length){var E=k[0].eventable.options.holdRepeatInterval;E<=0||(c.holdIntervalHandle=setTimeout((function(){a.pointerEvents.fire({interaction:c,eventTarget:m,type:"hold",pointer:d,event:d},a)}),E))}}})},yd=bd;es.default=yd;var ts={};function wd(o){return(0,ee.default)(this.events.options,o),this}Object.defineProperty(ts,"__esModule",{value:!0}),ts.default=void 0;var kd={id:"pointer-events/interactableTargets",install:function(o){var a=o.Interactable;a.prototype.pointerEvents=wd;var c=a.prototype._backCompatOption;a.prototype._backCompatOption=function(d,m){var k=c.call(this,d,m);return k===this&&(this.events.options[d]=m),k}},listeners:{"pointerEvents:collect-targets":function(o,a){var c=o.targets,d=o.node,m=o.type,k=o.eventTarget;a.interactables.forEachMatch(d,(function(E){var S=E.events,_=S.options;S.types[m]&&S.types[m].length&&E.testIgnoreAllow(_,d,k)&&c.push({node:d,eventable:S,props:{interactable:E}})}))},"interactable:new":function(o){var a=o.interactable;a.events.getRect=function(c){return a.getRect(c)}},"interactable:set":function(o,a){var c=o.interactable,d=o.options;(0,ee.default)(c.events.options,a.pointerEvents.defaults),(0,ee.default)(c.events.options,d.pointerEvents||{})}}},xd=kd;ts.default=xd;var go={};Object.defineProperty(go,"__esModule",{value:!0}),go.default=void 0;var Sd={id:"pointer-events",install:function(o){o.usePlugin(po),o.usePlugin(es.default),o.usePlugin(ts.default)}},Cd=Sd;go.default=Cd;var Ri={};function Ba(o){var a=o.Interactable;o.actions.phases.reflow=!0,a.prototype.reflow=function(c){return(function(d,m,k){for(var E=h.default.string(d.target)?Te.from(d._context.querySelectorAll(d.target)):[d.target],S=k.window.Promise,_=S?[]:null,j=function(){var Y=E[D],ae=d.getRect(Y);if(!ae)return"break";var fe=Te.find(k.interactions.list,(function(Qe){return Qe.interacting()&&Qe.interactable===d&&Qe.element===Y&&Qe.prepared.name===m.name})),ie=void 0;if(fe)fe.move(),_&&(ie=fe._reflowPromise||new S((function(Qe){fe._reflowResolve=Qe})));else{var Oe=(0,U.tlbrToXywh)(ae),We={page:{x:Oe.x,y:Oe.y},client:{x:Oe.x,y:Oe.y},timeStamp:k.now()},Me=ve.coordsToEvent(We);ie=(function(Qe,st,_t,jt,Xt){var At=Qe.interactions.new({pointerType:"reflow"}),Wt={interaction:At,event:Xt,pointer:Xt,eventTarget:_t,phase:"reflow"};At.interactable=st,At.element=_t,At.prevEvent=Xt,At.updatePointer(Xt,Xt,_t,!0),ve.setZeroCoords(At.coords.delta),(0,In.copyAction)(At.prepared,jt),At._doPhase(Wt);var Xn=Qe.window.Promise,kr=Xn?new Xn((function(Rs){At._reflowResolve=Rs})):void 0;return At._reflowPromise=kr,At.start(jt,st,_t),At._interacting?(At.move(Wt),At.end(Xt)):(At.stop(),At._reflowResolve()),At.removePointer(Xt,Xt),kr})(k,d,Y,m,Me)}_&&_.push(ie)},D=0;D<E.length&&j()!=="break";D++);return _&&S.all(_).then((function(){return d}))})(this,c,o)}}Object.defineProperty(Ri,"__esModule",{value:!0}),Ri.default=void 0,Ri.install=Ba;var _d={id:"reflow",install:Ba,listeners:{"interactions:stop":function(o,a){var c=o.interaction;c.pointerType==="reflow"&&(c._reflowResolve&&c._reflowResolve(),Te.remove(a.interactions.list,c))}}},Pd=_d;Ri.default=Pd;var ii={};Object.defineProperty(ii,"__esModule",{value:!0}),ii.default=void 0,Jt.default.use(qn.default),Jt.default.use(ur.default),Jt.default.use(go.default),Jt.default.use(T.default),Jt.default.use(fo.default),Jt.default.use(un.default),Jt.default.use(_r.default),Jt.default.use(Qn.default),Jt.default.use(Ri.default);var Ed=Jt.default;ii.default=Ed,Jt.default.default=Jt.default,_r.default,Qn.default,un.default,qn.default,_n.default,T.default,Jt.default,fo.default,ur.default,go.default,Ri.default;var oi={exports:{}};function Ls(o){return Ls=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(a){return typeof a}:function(a){return a&&typeof Symbol=="function"&&a.constructor===Symbol&&a!==Symbol.prototype?"symbol":typeof a},Ls(o)}Object.defineProperty(oi.exports,"__esModule",{value:!0}),oi.exports.default=void 0;var Td=ii.default;if(oi.exports.default=Td,Ls(oi)==="object"&&oi)try{oi.exports=ii.default}catch{}return ii.default.default=ii.default,oi.exports}))})(js)),js.exports}var qd=Hd();const Ga=Ad(qd);const os=window,wa=os.ShadowRoot&&(os.ShadyCSS===void 0||os.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ka=Symbol(),Xa=new WeakMap;let Ec=class{constructor(t,e,n){if(this._$cssResult$=!0,n!==ka)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(wa&&t===void 0){const n=e!==void 0&&e.length===1;n&&(t=Xa.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&Xa.set(e,t))}return t}toString(){return this.cssText}};const Wd=r=>new Ec(typeof r=="string"?r:r+"",void 0,ka),On=(r,...t)=>{const e=r.length===1?r[0]:t.reduce(((n,i,l)=>n+(u=>{if(u._$cssResult$===!0)return u.cssText;if(typeof u=="number")return u;throw Error("Value passed to 'css' function must be a 'css' function result: "+u+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+r[l+1]),r[0]);return new Ec(e,r,ka)},Vd=(r,t)=>{wa?r.adoptedStyleSheets=t.map((e=>e instanceof CSSStyleSheet?e:e.styleSheet)):t.forEach((e=>{const n=document.createElement("style"),i=os.litNonce;i!==void 0&&n.setAttribute("nonce",i),n.textContent=e.cssText,r.appendChild(n)}))},Za=wa?r=>r:r=>r instanceof CSSStyleSheet?(t=>{let e="";for(const n of t.cssRules)e+=n.cssText;return Wd(e)})(r):r;var Bs;const ss=window,Ya=ss.trustedTypes,Gd=Ya?Ya.emptyScript:"",Ka=ss.reactiveElementPolyfillSupport,ra={toAttribute(r,t){switch(t){case Boolean:r=r?Gd:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,t){let e=r;switch(t){case Boolean:e=r!==null;break;case Number:e=r===null?null:Number(r);break;case Object:case Array:try{e=JSON.parse(r)}catch{e=null}}return e}},Tc=(r,t)=>t!==r&&(t==t||r==r),Ds={attribute:!0,type:String,converter:ra,reflect:!1,hasChanged:Tc},ia="finalized";let Bi=class extends HTMLElement{constructor(){super(),this._$Ei=new Map,this.isUpdatePending=!1,this.hasUpdated=!1,this._$El=null,this._$Eu()}static addInitializer(t){var e;this.finalize(),((e=this.h)!==null&&e!==void 0?e:this.h=[]).push(t)}static get observedAttributes(){this.finalize();const t=[];return this.elementProperties.forEach(((e,n)=>{const i=this._$Ep(n,e);i!==void 0&&(this._$Ev.set(i,n),t.push(i))})),t}static createProperty(t,e=Ds){if(e.state&&(e.attribute=!1),this.finalize(),this.elementProperties.set(t,e),!e.noAccessor&&!this.prototype.hasOwnProperty(t)){const n=typeof t=="symbol"?Symbol():"__"+t,i=this.getPropertyDescriptor(t,n,e);i!==void 0&&Object.defineProperty(this.prototype,t,i)}}static getPropertyDescriptor(t,e,n){return{get(){return this[e]},set(i){const l=this[t];this[e]=i,this.requestUpdate(t,l,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)||Ds}static finalize(){if(this.hasOwnProperty(ia))return!1;this[ia]=!0;const t=Object.getPrototypeOf(this);if(t.finalize(),t.h!==void 0&&(this.h=[...t.h]),this.elementProperties=new Map(t.elementProperties),this._$Ev=new Map,this.hasOwnProperty("properties")){const e=this.properties,n=[...Object.getOwnPropertyNames(e),...Object.getOwnPropertySymbols(e)];for(const i of n)this.createProperty(i,e[i])}return this.elementStyles=this.finalizeStyles(this.styles),!0}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const n=new Set(t.flat(1/0).reverse());for(const i of n)e.unshift(Za(i))}else t!==void 0&&e.push(Za(t));return e}static _$Ep(t,e){const n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}_$Eu(){var t;this._$E_=new Promise((e=>this.enableUpdating=e)),this._$AL=new Map,this._$Eg(),this.requestUpdate(),(t=this.constructor.h)===null||t===void 0||t.forEach((e=>e(this)))}addController(t){var e,n;((e=this._$ES)!==null&&e!==void 0?e:this._$ES=[]).push(t),this.renderRoot!==void 0&&this.isConnected&&((n=t.hostConnected)===null||n===void 0||n.call(t))}removeController(t){var e;(e=this._$ES)===null||e===void 0||e.splice(this._$ES.indexOf(t)>>>0,1)}_$Eg(){this.constructor.elementProperties.forEach(((t,e)=>{this.hasOwnProperty(e)&&(this._$Ei.set(e,this[e]),delete this[e])}))}createRenderRoot(){var t;const e=(t=this.shadowRoot)!==null&&t!==void 0?t:this.attachShadow(this.constructor.shadowRootOptions);return Vd(e,this.constructor.elementStyles),e}connectedCallback(){var t;this.renderRoot===void 0&&(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(t=this._$ES)===null||t===void 0||t.forEach((e=>{var n;return(n=e.hostConnected)===null||n===void 0?void 0:n.call(e)}))}enableUpdating(t){}disconnectedCallback(){var t;(t=this._$ES)===null||t===void 0||t.forEach((e=>{var n;return(n=e.hostDisconnected)===null||n===void 0?void 0:n.call(e)}))}attributeChangedCallback(t,e,n){this._$AK(t,n)}_$EO(t,e,n=Ds){var i;const l=this.constructor._$Ep(t,n);if(l!==void 0&&n.reflect===!0){const u=(((i=n.converter)===null||i===void 0?void 0:i.toAttribute)!==void 0?n.converter:ra).toAttribute(e,n.type);this._$El=t,u==null?this.removeAttribute(l):this.setAttribute(l,u),this._$El=null}}_$AK(t,e){var n;const i=this.constructor,l=i._$Ev.get(t);if(l!==void 0&&this._$El!==l){const u=i.getPropertyOptions(l),h=typeof u.converter=="function"?{fromAttribute:u.converter}:((n=u.converter)===null||n===void 0?void 0:n.fromAttribute)!==void 0?u.converter:ra;this._$El=l,this[l]=h.fromAttribute(e,u.type),this._$El=null}}requestUpdate(t,e,n){let i=!0;t!==void 0&&(((n=n||this.constructor.getPropertyOptions(t)).hasChanged||Tc)(this[t],e)?(this._$AL.has(t)||this._$AL.set(t,e),n.reflect===!0&&this._$El!==t&&(this._$EC===void 0&&(this._$EC=new Map),this._$EC.set(t,n))):i=!1),!this.isUpdatePending&&i&&(this._$E_=this._$Ej())}async _$Ej(){this.isUpdatePending=!0;try{await this._$E_}catch(e){Promise.reject(e)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var t;if(!this.isUpdatePending)return;this.hasUpdated,this._$Ei&&(this._$Ei.forEach(((i,l)=>this[l]=i)),this._$Ei=void 0);let e=!1;const n=this._$AL;try{e=this.shouldUpdate(n),e?(this.willUpdate(n),(t=this._$ES)===null||t===void 0||t.forEach((i=>{var l;return(l=i.hostUpdate)===null||l===void 0?void 0:l.call(i)})),this.update(n)):this._$Ek()}catch(i){throw e=!1,this._$Ek(),i}e&&this._$AE(n)}willUpdate(t){}_$AE(t){var e;(e=this._$ES)===null||e===void 0||e.forEach((n=>{var i;return(i=n.hostUpdated)===null||i===void 0?void 0:i.call(n)})),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$Ek(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$E_}shouldUpdate(t){return!0}update(t){this._$EC!==void 0&&(this._$EC.forEach(((e,n)=>this._$EO(n,this[n],e))),this._$EC=void 0),this._$Ek()}updated(t){}firstUpdated(t){}};Bi[ia]=!0,Bi.elementProperties=new Map,Bi.elementStyles=[],Bi.shadowRootOptions={mode:"open"},Ka?.({ReactiveElement:Bi}),((Bs=ss.reactiveElementVersions)!==null&&Bs!==void 0?Bs:ss.reactiveElementVersions=[]).push("1.6.3");var Ns;const as=window,Di=as.trustedTypes,Ja=Di?Di.createPolicy("lit-html",{createHTML:r=>r}):void 0,oa="$lit$",Ur=`lit$${(Math.random()+"").slice(9)}$`,Oc="?"+Ur,Xd=`<${Oc}>`,pi=document,Po=()=>pi.createComment(""),Eo=r=>r===null||typeof r!="object"&&typeof r!="function",Ac=Array.isArray,Zd=r=>Ac(r)||typeof r?.[Symbol.iterator]=="function",zs=`[ 	
\f\r]`,mo=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Qa=/-->/g,el=/>/g,si=RegExp(`>|${zs}(?:([^\\s"'>=/]+)(${zs}*=${zs}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),tl=/'/g,nl=/"/g,Mc=/^(?:script|style|textarea|title)$/i,Ic=r=>(t,...e)=>({_$litType$:r,strings:t,values:e}),Ct=Ic(1),rl=Ic(2),qr=Symbol.for("lit-noChange"),Nt=Symbol.for("lit-nothing"),il=new WeakMap,fi=pi.createTreeWalker(pi,129,null,!1);function Lc(r,t){if(!Array.isArray(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ja!==void 0?Ja.createHTML(t):t}const Yd=(r,t)=>{const e=r.length-1,n=[];let i,l=t===2?"<svg>":"",u=mo;for(let h=0;h<e;h++){const v=r[h];let b,w,x=-1,P=0;for(;P<v.length&&(u.lastIndex=P,w=u.exec(v),w!==null);)P=u.lastIndex,u===mo?w[1]==="!--"?u=Qa:w[1]!==void 0?u=el:w[2]!==void 0?(Mc.test(w[2])&&(i=RegExp("</"+w[2],"g")),u=si):w[3]!==void 0&&(u=si):u===si?w[0]===">"?(u=i??mo,x=-1):w[1]===void 0?x=-2:(x=u.lastIndex-w[2].length,b=w[1],u=w[3]===void 0?si:w[3]==='"'?nl:tl):u===nl||u===tl?u=si:u===Qa||u===el?u=mo:(u=si,i=void 0);const O=u===si&&r[h+1].startsWith("/>")?" ":"";l+=u===mo?v+Xd:x>=0?(n.push(b),v.slice(0,x)+oa+v.slice(x)+Ur+O):v+Ur+(x===-2?(n.push(void 0),h):O)}return[Lc(r,l+(r[e]||"<?>")+(t===2?"</svg>":"")),n]};let sa=class Rc{constructor({strings:t,_$litType$:e},n){let i;this.parts=[];let l=0,u=0;const h=t.length-1,v=this.parts,[b,w]=Yd(t,e);if(this.el=Rc.createElement(b,n),fi.currentNode=this.el.content,e===2){const x=this.el.content,P=x.firstChild;P.remove(),x.append(...P.childNodes)}for(;(i=fi.nextNode())!==null&&v.length<h;){if(i.nodeType===1){if(i.hasAttributes()){const x=[];for(const P of i.getAttributeNames())if(P.endsWith(oa)||P.startsWith(Ur)){const O=w[u++];if(x.push(P),O!==void 0){const I=i.getAttribute(O.toLowerCase()+oa).split(Ur),R=/([.?@])?(.*)/.exec(O);v.push({type:1,index:l,name:R[2],strings:I,ctor:R[1]==="."?Jd:R[1]==="?"?eh:R[1]==="@"?th:hs})}else v.push({type:6,index:l})}for(const P of x)i.removeAttribute(P)}if(Mc.test(i.tagName)){const x=i.textContent.split(Ur),P=x.length-1;if(P>0){i.textContent=Di?Di.emptyScript:"";for(let O=0;O<P;O++)i.append(x[O],Po()),fi.nextNode(),v.push({type:2,index:++l});i.append(x[P],Po())}}}else if(i.nodeType===8)if(i.data===Oc)v.push({type:2,index:l});else{let x=-1;for(;(x=i.data.indexOf(Ur,x+1))!==-1;)v.push({type:7,index:l}),x+=Ur.length-1}l++}}static createElement(t,e){const n=pi.createElement("template");return n.innerHTML=t,n}};function Ni(r,t,e=r,n){var i,l,u,h;if(t===qr)return t;let v=n!==void 0?(i=e._$Co)===null||i===void 0?void 0:i[n]:e._$Cl;const b=Eo(t)?void 0:t._$litDirective$;return v?.constructor!==b&&((l=v?._$AO)===null||l===void 0||l.call(v,!1),b===void 0?v=void 0:(v=new b(r),v._$AT(r,e,n)),n!==void 0?((u=(h=e)._$Co)!==null&&u!==void 0?u:h._$Co=[])[n]=v:e._$Cl=v),v!==void 0&&(t=Ni(r,v._$AS(r,t.values),v,n)),t}let Kd=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){var e;const{el:{content:n},parts:i}=this._$AD,l=((e=t?.creationScope)!==null&&e!==void 0?e:pi).importNode(n,!0);fi.currentNode=l;let u=fi.nextNode(),h=0,v=0,b=i[0];for(;b!==void 0;){if(h===b.index){let w;b.type===2?w=new ds(u,u.nextSibling,this,t):b.type===1?w=new b.ctor(u,b.name,b.strings,this,t):b.type===6&&(w=new nh(u,this,t)),this._$AV.push(w),b=i[++v]}h!==b?.index&&(u=fi.nextNode(),h++)}return fi.currentNode=pi,l}v(t){let e=0;for(const n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,e),e+=n.strings.length-2):n._$AI(t[e])),e++}},ds=class $c{constructor(t,e,n,i){var l;this.type=2,this._$AH=Nt,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=n,this.options=i,this._$Cp=(l=i?.isConnected)===null||l===void 0||l}get _$AU(){var t,e;return(e=(t=this._$AM)===null||t===void 0?void 0:t._$AU)!==null&&e!==void 0?e:this._$Cp}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Ni(this,t,e),Eo(t)?t===Nt||t==null||t===""?(this._$AH!==Nt&&this._$AR(),this._$AH=Nt):t!==this._$AH&&t!==qr&&this._(t):t._$litType$!==void 0?this.g(t):t.nodeType!==void 0?this.$(t):Zd(t)?this.T(t):this._(t)}k(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}$(t){this._$AH!==t&&(this._$AR(),this._$AH=this.k(t))}_(t){this._$AH!==Nt&&Eo(this._$AH)?this._$AA.nextSibling.data=t:this.$(pi.createTextNode(t)),this._$AH=t}g(t){var e;const{values:n,_$litType$:i}=t,l=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=sa.createElement(Lc(i.h,i.h[0]),this.options)),i);if(((e=this._$AH)===null||e===void 0?void 0:e._$AD)===l)this._$AH.v(n);else{const u=new Kd(l,this),h=u.u(this.options);u.v(n),this.$(h),this._$AH=u}}_$AC(t){let e=il.get(t.strings);return e===void 0&&il.set(t.strings,e=new sa(t)),e}T(t){Ac(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let n,i=0;for(const l of t)i===e.length?e.push(n=new $c(this.k(Po()),this.k(Po()),this,this.options)):n=e[i],n._$AI(l),i++;i<e.length&&(this._$AR(n&&n._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){var n;for((n=this._$AP)===null||n===void 0||n.call(this,!1,!0,e);t&&t!==this._$AB;){const i=t.nextSibling;t.remove(),t=i}}setConnected(t){var e;this._$AM===void 0&&(this._$Cp=t,(e=this._$AP)===null||e===void 0||e.call(this,t))}},hs=class{constructor(t,e,n,i,l){this.type=1,this._$AH=Nt,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=l,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=Nt}get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}_$AI(t,e=this,n,i){const l=this.strings;let u=!1;if(l===void 0)t=Ni(this,t,e,0),u=!Eo(t)||t!==this._$AH&&t!==qr,u&&(this._$AH=t);else{const h=t;let v,b;for(t=l[0],v=0;v<l.length-1;v++)b=Ni(this,h[n+v],e,v),b===qr&&(b=this._$AH[v]),u||(u=!Eo(b)||b!==this._$AH[v]),b===Nt?t=Nt:t!==Nt&&(t+=(b??"")+l[v+1]),this._$AH[v]=b}u&&!i&&this.j(t)}j(t){t===Nt?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Jd=class extends hs{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Nt?void 0:t}};const Qd=Di?Di.emptyScript:"";let eh=class extends hs{constructor(){super(...arguments),this.type=4}j(t){t&&t!==Nt?this.element.setAttribute(this.name,Qd):this.element.removeAttribute(this.name)}},th=class extends hs{constructor(t,e,n,i,l){super(t,e,n,i,l),this.type=5}_$AI(t,e=this){var n;if((t=(n=Ni(this,t,e,0))!==null&&n!==void 0?n:Nt)===qr)return;const i=this._$AH,l=t===Nt&&i!==Nt||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,u=t!==Nt&&(i===Nt||l);l&&this.element.removeEventListener(this.name,this,i),u&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){var e,n;typeof this._$AH=="function"?this._$AH.call((n=(e=this.options)===null||e===void 0?void 0:e.host)!==null&&n!==void 0?n:this.element,t):this._$AH.handleEvent(t)}},nh=class{constructor(t,e,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){Ni(this,t)}};const rh={I:ds},ol=as.litHtmlPolyfillSupport;ol?.(sa,ds),((Ns=as.litHtmlVersions)!==null&&Ns!==void 0?Ns:as.litHtmlVersions=[]).push("2.8.0");const ih=(r,t,e)=>{var n,i;const l=(n=e?.renderBefore)!==null&&n!==void 0?n:t;let u=l._$litPart$;if(u===void 0){const h=(i=e?.renderBefore)!==null&&i!==void 0?i:null;l._$litPart$=u=new ds(t.insertBefore(Po(),h),h,void 0,e??{})}return u._$AI(r),u};var Fs,Us;let Hn=class extends Bi{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var t,e;const n=super.createRenderRoot();return(t=(e=this.renderOptions).renderBefore)!==null&&t!==void 0||(e.renderBefore=n.firstChild),n}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=ih(e,this.renderRoot,this.renderOptions)}connectedCallback(){var t;super.connectedCallback(),(t=this._$Do)===null||t===void 0||t.setConnected(!0)}disconnectedCallback(){var t;super.disconnectedCallback(),(t=this._$Do)===null||t===void 0||t.setConnected(!1)}render(){return qr}};Hn.finalized=!0,Hn._$litElement$=!0,(Fs=globalThis.litElementHydrateSupport)===null||Fs===void 0||Fs.call(globalThis,{LitElement:Hn});const sl=globalThis.litElementPolyfillSupport;sl?.({LitElement:Hn});((Us=globalThis.litElementVersions)!==null&&Us!==void 0?Us:globalThis.litElementVersions=[]).push("3.3.3");const Wr=r=>t=>typeof t=="function"?((e,n)=>(customElements.define(e,n),n))(r,t):((e,n)=>{const{kind:i,elements:l}=n;return{kind:i,elements:l,finisher(u){customElements.define(e,u)}}})(r,t);const oh=(r,t)=>t.kind==="method"&&t.descriptor&&!("value"in t.descriptor)?{...t,finisher(e){e.createProperty(t.key,r)}}:{kind:"field",key:Symbol(),placement:"own",descriptor:{},originalKey:t.key,initializer(){typeof t.initializer=="function"&&(this[t.key]=t.initializer.call(this))},finisher(e){e.createProperty(t.key,r)}},sh=(r,t,e)=>{t.constructor.createProperty(e,r)};function wt(r){return(t,e)=>e!==void 0?sh(r,t,e):oh(r,t)}function ah(r){return wt({...r,state:!0})}const lh=({finisher:r,descriptor:t})=>(e,n)=>{var i;if(n===void 0){const l=(i=e.originalKey)!==null&&i!==void 0?i:e.key,u=t!=null?{kind:"method",placement:"prototype",key:l,descriptor:t(e.key)}:{...e,key:l};return r!=null&&(u.finisher=function(h){r(h,l)}),u}{const l=e.constructor;t!==void 0&&Object.defineProperty(e,n,t(n)),r?.(l,n)}};function mi(r,t){return lh({descriptor:e=>({get(){var i,l;return(l=(i=this.renderRoot)===null||i===void 0?void 0:i.querySelector(r))!==null&&l!==void 0?l:null},enumerable:!0,configurable:!0})})}var Hs;((Hs=window.HTMLSlotElement)===null||Hs===void 0?void 0:Hs.prototype.assignedElements)!=null;const jc={ATTRIBUTE:1,CHILD:2},Bc=r=>(...t)=>({_$litDirective$:r,values:t});class Dc{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,n){this._$Ct=t,this._$AM=e,this._$Ci=n}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}const al=Bc(class extends Dc{constructor(r){var t;if(super(r),r.type!==jc.ATTRIBUTE||r.name!=="class"||((t=r.strings)===null||t===void 0?void 0:t.length)>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(r){return" "+Object.keys(r).filter((t=>r[t])).join(" ")+" "}update(r,[t]){var e,n;if(this.it===void 0){this.it=new Set,r.strings!==void 0&&(this.nt=new Set(r.strings.join(" ").split(/\s/).filter((l=>l!==""))));for(const l in t)t[l]&&!(!((e=this.nt)===null||e===void 0)&&e.has(l))&&this.it.add(l);return this.render(t)}const i=r.element.classList;this.it.forEach((l=>{l in t||(i.remove(l),this.it.delete(l))}));for(const l in t){const u=!!t[l];u===this.it.has(l)||!((n=this.nt)===null||n===void 0)&&n.has(l)||(u?(i.add(l),this.it.add(l)):(i.remove(l),this.it.delete(l)))}return qr}}),uh=Tt`
<svg
  viewBox="0 0 40 40"
  xmlns="http://www.w3.org/2000/svg"
>
  <path class="fill-color" d="m10.5 17.5c1.3807119 0 2.5 1.1192881 2.5 2.5s-1.1192881 2.5-2.5 2.5c-1.38071187 0-2.5-1.1192881-2.5-2.5s1.11928813-2.5 2.5-2.5zm9.5 0c1.3807119 0 2.5 1.1192881 2.5 2.5s-1.1192881 2.5-2.5 2.5-2.5-1.1192881-2.5-2.5 1.1192881-2.5 2.5-2.5zm9.5 0c1.3807119 0 2.5 1.1192881 2.5 2.5s-1.1192881 2.5-2.5 2.5-2.5-1.1192881-2.5-2.5 1.1192881-2.5 2.5-2.5z" fill-rule="evenodd"/>
</svg>
`;class ch extends on{static get styles(){return bt`
      :host {
        width: var(--iconWidth, 'auto');
        height: var(--iconHeight, 'auto');
      }

      .fill-color {
        fill: var(--iconFillColor);
      }

      .stroke-color {
        stroke: var(--iconStrokeColor);
      }
    `}render(){return uh}}customElements.define("ia-icon-ellipses",ch);const dh=On`42px`,qs=On`var(--menuWidth, 320px)`,ll=On`var(--animationTiming, 200ms)`,hh=On`
  .main {
    overflow: hidden;
    width: 100%;
    height: 100%;
  }

  .animate {
    transition: transform ${ll} ease-out;
  }

  .menu {
    position: absolute;
    top: 0;
    left: 0;
    bottom: 0;
    width: ${qs};
    padding: 0.5rem 0.5rem 0 0;
    box-sizing: border-box;
    font-size: 1.4rem;
    color: var(--primaryTextColor);
    background: var(--menuSliderBg);
    transform: translateX(calc(${qs} * -1));
  }

  button {
    cursor: pointer;
  }

  header {
    margin: 0 0 0.5rem 0;
  }

  header * {
    margin: 0;
    display: inline-block;
  }
  header button {
    cursor: pointer;
  }

  header.with-secondary-action .details {
    width: 80%;
  }

  header .details {
    font-weight: bold;
    width: 88%;
  }

  header .custom-action > *,
  button.close {
    padding: 0;
    background-color: transparent;
    border: 0;
    --iconWidth: var(--menuSliderHeaderIconWidth);
    --iconHeight: var(--menuSliderHeaderIconHeight);
  }

  header .custom-action,
  button.close {
    position: absolute;
  }
  button.close {
    min-width: 38px;
    min-height: 38px;
    display: flex;
    justify-content: center;
    align-items: center;
    right: 0;
    top: 0;
  }

  .content {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: ${dh};
    z-index: 1;
    transform: translateX(calc(${qs} * -1));
    transition: transform ${ll} ease-out;
    background: var(--activeButtonBg);
    border-right: 0.2rem solid;
    border-color: var(--subpanelRightBorderColor);
    padding: 0.5rem 0 0 0.5rem;
    display: flex;
    flex-direction: column;
  }

  .open {
    transform: translateX(0);
  }

  .menu-list {
    padding: 0;
    margin: 0;
    list-style: none;
    background: var(--menuSliderBg);
  }
  .menu-list li {
    margin-bottom: 0.2rem;
  }

  .content > section {
    overflow: auto;
    overscroll-behavior: contain;
  }
`,fh=Tt`
<svg
  viewBox="0 0 18 18"
  xmlns="http://www.w3.org/2000/svg"
>
  <path d="m9 0c4.9705627 0 9 4.02943725 9 9 0 4.9705627-4.0294373 9-9 9-4.97056275 0-9-4.0294373-9-9 0-4.97056275 4.02943725-9 9-9zm1.6976167 5.28352881c-.365258-.3556459-.9328083-.37581056-1.32099801-.06558269l-.09308988.0844372-3 3.08108108-.08194436.09533317c-.27484337.36339327-.26799482.87009349.01656959 1.22592581l.084491.09308363 3 2.91891889.09533796.0818904c.3633964.2746544.8699472.2677153 1.2256839-.0167901l.093059-.0844712.0818904-.095338c.2746544-.3633964.2677153-.8699472-.0167901-1.2256839l-.0844712-.093059-2.283355-2.2222741 2.3024712-2.36338332.0819252-.09530804c.2997677-.39632298.2644782-.96313393-.1007797-1.31877983z" fill-rule="evenodd" class="fill-color" />
</svg>
`;class ph extends on{static get styles(){return bt`
      :host {
        width: var(--iconWidth, 'auto');
        height: var(--iconHeight, 'auto');
      }

      .fill-color {
        fill: var(--iconFillColor);
      }

      .stroke-color {
        stroke: var(--iconStrokeColor);
      }
    `}render(){return fh}}customElements.define("ia-icon-collapse-sidebar",ph);const gh=On`
  a {
    display: inline-block;
    text-decoration: none;
  }

  button.menu-item {
    -webkit-appearance: none;
    appearance: none;
  }

  .menu-item {
    display: inline-flex;
    width: 100%;
    padding: 0;
    font-size: 1.6rem;
    text-align: left;
    background: transparent;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    border: none;
    cursor: pointer;
    transition: background-color 0.2s;
    border-radius: 6px;
  }

  .menu-item:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }

  .label {
    display: var(--menuButtonLabelDisplay, none);
    padding: 0;
    font-weight: 400;
    color: var(--primaryTextColor);
    text-align: left;
    vertical-align: middle;
    margin-left: 1rem;
  }

  .menu-details {
    color: var(--primaryTextColor);
    display: inline-block;
    margin-left: 0.5rem;
    font-style: italic;
    font-size: 1.5rem;
  }

  .menu-item > .icon {
    position: relative;
    display: inline-flex;
    z-index: 2;
    min-width: 4.2rem;
    max-width: 4.2rem;
    height: 4.2rem;
    vertical-align: middle;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
  }

  .menu-item > .icon > * {
    /* Prevent tooltip containing icon literal description */
    pointer-events: none;
  }

  .menu-item[aria-expanded='true'] .icon {
    background-color: var(--activeButtonBg);
    border-radius: 1rem 0 0 1rem;
  }

  .icon .fill-color {
    fill: #999;
  }

  .icon.active .fill-color {
    fill: #fff;
  }
`;let hr=class extends Hn{constructor(){super(...arguments),this.icon="",this.href="",this.label="",this.menuDetails="",this.buttonId="",this.selected=!1,this.followable=!1}static get styles(){return gh}onClick(t){t.preventDefault(),this.dispatchMenuTypeSelectedEvent()}dispatchMenuTypeSelectedEvent(){this.dispatchEvent(new CustomEvent("menuTypeSelected",{bubbles:!0,composed:!0,detail:{id:this.buttonId}}))}get iconClass(){return this.selected?"active":""}get menuItem(){return Ct`
      <span
        class="icon ${this.iconClass}"
        aria-hidden="true"
        title="${this.label}"
        >${this.icon}</span
      >
      <span class="label">${this.label}</span>
      <span class="menu-details">${this.menuDetails}</span>
    `}get linkButton(){return Ct`
      <a
        href="${this.href}"
        class="menu-item"
        aria-expanded="${this.selected}"
        @click=${this.followable?void 0:this.onClick}
        >${this.menuItem}</a
      >
    `}get clickButton(){return Ct`
      <button
        class="menu-item"
        aria-expanded="${this.selected}"
        @click=${this.onClick}
      >
        ${this.menuItem}
      </button>
    `}render(){return this.href?this.linkButton:this.clickButton}};hr.shadowRootOptions={...Hn.shadowRootOptions,delegatesFocus:!0};Ze([wt({type:Object})],hr.prototype,"icon",void 0);Ze([wt({type:String})],hr.prototype,"href",void 0);Ze([wt({type:String})],hr.prototype,"label",void 0);Ze([wt({type:Object})],hr.prototype,"menuDetails",void 0);Ze([wt({type:String})],hr.prototype,"buttonId",void 0);Ze([wt({type:Boolean})],hr.prototype,"selected",void 0);Ze([wt({type:Boolean})],hr.prototype,"followable",void 0);hr=Ze([Wr("menu-button")],hr);const mh={closeDrawer:"menuSliderClosed"};let fr=class extends Hn{constructor(){super(...arguments),this.menus=[],this.open=!1,this.manuallyHandleClose=!1,this.selectedMenu="",this.selectedMenuAction=Nt,this.animateMenuOpen=!1}static get styles(){return hh}updated(){var t;const e=((t=this.selectedMenuDetails)===null||t===void 0?void 0:t.actionButton)||Nt;e!==this.selectedMenuAction&&(this.selectedMenuAction=e)}setSelectedMenu({detail:t}){var e;const{id:n}=t;this.selectedMenu=this.selectedMenu===n?"":n,this.selectedMenuAction=((e=this.selectedMenuDetails)===null||e===void 0?void 0:e.actionButton)||Nt,this.updateComplete.then(()=>{var i;(i=this.contentCloseButton)===null||i===void 0||i.focus()})}closeMenu(){this.manuallyHandleClose||(this.open=!1);const{closeDrawer:t}=mh,e=new CustomEvent(t,{detail:this.selectedMenuDetails});this.dispatchEvent(e)}closePanel(){const t=this.selectedMenu;this.selectedMenu="",this.selectedMenuAction=Nt,t&&this.updateComplete.then(()=>{const e=this.menus.findIndex(n=>n.id===t);if(e!==-1){const n=this.menuList.querySelector(`li:nth-child(${e+1}) menu-button`);n?.focus()}})}handleKeyDown(t){t.key==="Escape"&&(t.preventDefault(),this.selectedMenu?this.closePanel():this.closeMenu())}get selectedMenuDetails(){return this.menus.find(t=>t.id===this.selectedMenu)}get sliderDetailsClass(){const t=this.animateMenuOpen?"animate":"",e=this.open?"open":"";return`${t} ${e}`}get selectedMenuClass(){return this.selectedMenu?"open":""}get menuItems(){return this.menus.map(t=>Ct`
        <li>
          <menu-button
            @menuTypeSelected=${this.setSelectedMenu}
            .icon=${t.icon}
            .label=${t.label}
            .menuDetails=${t.menuDetails||""}
            .buttonId=${t.id}
            .selected=${t.id===this.selectedMenu}
            .followable=${t.followable||!1}
            .href=${t.href||""}
          ></menu-button>
        </li>
      `)}get renderMenuHeader(){const{label:t="",menuDetails:e=""}=this.selectedMenuDetails||{},n=this.selectedMenuAction?"with-secondary-action":"",i=this.selectedMenuAction?Ct`<span class="custom-action">${this.selectedMenuAction}</span>`:Nt;return Ct`
      <header class="${n}">
        <div class="details">
          <h3>${t}</h3>
          <span class="extra-details">${e}</span>
        </div>
        ${i}
        <button
          class="close"
          aria-label="Close this menu"
          title="Close this menu"
          @click=${this.closePanel}
        >
          <ia-icon-collapse-sidebar></ia-icon-collapse-sidebar>
        </button>
      </header>
    `}get closeButton(){return Ct`
      <button
        class="close"
        aria-label="Close this menu"
        title="Close this menu"
        @click=${this.closeMenu}
      >
        <ia-icon-collapse-sidebar></ia-icon-collapse-sidebar>
      </button>
    `}render(){var t;return Ct`
      <div class="main" @keydown=${this.handleKeyDown}>
        <div class="menu ${this.sliderDetailsClass}">
          ${this.closeButton}
          <ul class="menu-list">
            ${this.menuItems}
          </ul>
          <div
            class="content ${this.selectedMenuClass}"
            @menuTypeSelected=${this.setSelectedMenu}
          >
            ${this.renderMenuHeader}
            <section>
              <div class="selected-menu">
                ${((t=this.selectedMenuDetails)===null||t===void 0?void 0:t.component)||Nt}
              </div>
            </section>
          </div>
        </div>
      </div>
    `}};Ze([wt({type:Array})],fr.prototype,"menus",void 0);Ze([wt({type:Boolean})],fr.prototype,"open",void 0);Ze([wt({type:Boolean})],fr.prototype,"manuallyHandleClose",void 0);Ze([wt({type:String})],fr.prototype,"selectedMenu",void 0);Ze([wt({type:Object})],fr.prototype,"selectedMenuAction",void 0);Ze([wt({type:Boolean})],fr.prototype,"animateMenuOpen",void 0);Ze([mi(".content.open button.close")],fr.prototype,"contentCloseButton",void 0);Ze([mi(".menu-list")],fr.prototype,"menuList",void 0);fr=Ze([Wr("ia-menu-slider")],fr);let aa=class extends Hn{constructor(){super(...arguments),this.loaderMessage=""}get bookIconSvg(){return rl`
      <g class="bookIcon" transform="matrix(1 0 0 -1 28 67.362264)">
        <path d="m44.71698 31.6981124v-29.99320678s-18.0956599.30735848-18.6322637-.7171698c-.0633962-.12226414-1.890566-.59207545-2.9745282-.59207545-1.3228302 0-3.5122641 0-4.1286791.74547168-.9707547 1.17452827-18.82811278.71660375-18.82811278.71660375v30.040754l1.83849052.7867924.29094339-28.48188608s15.94981097.15339622 17.09094297-1.10716978c.8145283-.90056602 4.997547-.91641507 5.3450942-.3526415.9611321 1.55716977 14.7101883 1.31716978 17.6077354 1.45981128l.3266038 28.22830118z"/>
        <path d="m40.1129424 33.5957539h-12.8337733c-1.8690565 0-3.1098112-.7545283-3.9299999-1.6279245v-26.70452764l1.2362264-.00792453c.4584906.72962262 3.0922641 1.39415091 3.0922641 1.39415091h10.1298111s1.0381131.01754717 1.5141509.47377357c.5643396.54056602.7913207 1.36981129.7913207 1.36981129z"/>
        <path d="m17.3354713 33.5957539h-12.8337733v-25.37660316s0-.75283017.49358489-1.14113205c.52867924-.41433961 1.3415094-.42849055 1.3415094-.42849055h10.59905631s2.2075471-.52698112 3.0928301-1.39415091l1.2.00792453v26.74245214c-.8201886.8581132-2.0530188 1.59-3.8932074 1.59"/>
      </g>
    `}get icon(){return this.bookIconSvg}get loader(){return rl`
    <svg
      height="100"
      viewBox="0 0 100 100"
      width="100"
      xmlns="http://www.w3.org/2000/svg"
      aria-labelledby="item-loading"
    >
      <title id="item-loading">Currently loading viewer.</title>
      <desc>Please wait while we load theater.</desc>
      <g fill="#333" fill-rule="evenodd" class="book-icon">
        ${this.icon}
        <path
          class="ring"
          d="m17.8618849 11.6970233c18.5864635-15.59603144 45.6875867-15.59603102 64.2740497.000001 1.9271446 1.6170806 2.1785128 4.4902567.5614466 6.4174186-1.6170661 1.9271618-4.4902166 2.1785323-6.4173612.5614517-15.1996922-12.75416882-37.3625282-12.75416916-52.5622206-.000001-15.19969387 12.7541707-19.04823077 34.5805019-9.1273354 51.7641499 9.9208955 17.183646 30.7471499 24.7638499 49.3923323 17.9774983 18.6451823-6.7863521 29.7266014-25.9801026 26.2811129-45.5206248-.436848-2.4775114 1.2174186-4.8400696 3.6949079-5.2769215 2.4774893-.4368518 4.8400264 1.2174296 5.2768744 3.694941 4.2132065 23.8945096-9.3373563 47.3649806-32.137028 55.6634567-22.799672 8.2984758-48.2663986-.9707372-60.39785211-21.9832155-12.1314534-21.012481-7.42539173-47.7021198 11.16107351-63.2981544z"
          fill-rule="nonzero"
        />
      </g>
    </svg>
    `}render(){const t=this.loaderMessage?Ct`<h2>${this.loaderMessage}</h2>`:Nt;return Ct`
      <div class="place-holder">
        ${t} ${this.loader}
        <h3>Loading viewer</h3>
      </div>
    `}static get styles(){return On`
      .place-holder {
        width: 30%;
        margin: auto;
        text-align: center;
        color: var(--primaryTextColor);
      }

      .place-holder {
        position: relative;
      }

      .place-holder svg {
        display: block;
        width: 60%;
        max-width: 100px;
        height: auto;
        margin: auto;
      }

      svg * {
        fill: var(--primaryTextColor);
      }

      svg .ring {
        animation: rotate 1.3s infinite linear;
        transform-origin: 50px 50px;
        transform-box: fill-box;
        display: block; // transform won't work on inline style
      }

      @keyframes rotate {
        0% {
          -moz-transform: rotate(-360deg);
          -webkit-transform: rotate(-360deg);
          transform: rotate(-360deg);
        }
      }
    `}};Ze([wt({type:String})],aa.prototype,"loaderMessage",void 0);aa=Ze([Wr("ia-itemnav-loader")],aa);let la=class extends Hn{constructor(){super(...arguments),this.identifier=""}emitLoaded(){this.dispatchEvent(new CustomEvent("loadingStateUpdated",{detail:{loaded:!0}}))}updated(t){t.has("identifier")&&this.emitLoaded()}get downloadUrl(){return`/download/${this.identifier}`}render(){return Ct`
      <section>
        <h2>THERE IS NO PREVIEW AVAILABLE FOR THIS ITEM</h2>
        <p>
          This item does not appear to have any files that can be experienced on
          Archive.org. <br />
          Please download files in this item to interact with them on your
          computer.
        </p>
        <a href=${this.downloadUrl}>Show all files</a>
      </section>
    `}static get styles(){return On`
      :host {
        color: var(--primaryTextColor, #fff);
        text-align: center;
      }
      section {
        width: 100%;
        margin: 5%;
        padding: 0 5%;
      }
      p {
        font-size: 1.4rem;
      }
      a {
        color: var(--primaryTextColor, #fff);
        background-color: rgb(25, 72, 128);
        min-height: 35px;
        cursor: pointer;
        line-height: normal;
        border-radius: 0.4rem;
        text-align: center;
        vertical-align: middle;
        font-size: 1.4rem;
        font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
        display: inline-block;
        padding: 0.85rem 1.2rem;
        border: 1px solid rgb(197, 209, 223);
        white-space: nowrap;
        appearance: auto;
        box-sizing: border-box;
        user-select: none;
        text-decoration: none;
      }
    `}};Ze([wt({type:String})],la.prototype,"identifier",void 0);la=Ze([Wr("ia-no-theater-available")],la);let dn=class extends Hn{constructor(){super(...arguments),this.viewAvailable=!0,this.baseHost="archive.org",this.signedIn=!1,this.menuContents=[],this.menuShortcuts=[],this.viewportInFullscreen=null,this.menuOpened=!1,this.loaded=!1,this.openMenuState="shift"}disconnectedCallback(){super.disconnectedCallback(),this.removeResizeObserver()}updated(t){if(t.has("sharedObserver")){const e=t.get("sharedObserver");e?.removeObserver(this.resizeObserverConfig),this.setResizeObserver()}}handleResize(t){const{width:e}=t.contentRect;if(e<=600){this.openMenuState="overlay";return}this.openMenuState="shift"}setResizeObserver(){var t,e;(t=this.sharedObserver)===null||t===void 0||t.addObserver(this.resizeObserverConfig),(e=this.sharedObserver)===null||e===void 0||e.addObserver({target:this.headerSlot,handler:{handleResize:({contentRect:n})=>{n.height&&this.requestUpdate()}}})}removeResizeObserver(){var t;(t=this.sharedObserver)===null||t===void 0||t.removeObserver(this.resizeObserverConfig)}get resizeObserverConfig(){return{handler:this,target:this.frame}}get loaderTitle(){return this.viewportInFullscreen?"Internet Archive":""}get loadingArea(){return Ct`
      <div class="loading-area">
        <div class="loading-view">
          <ia-itemnav-loader
            .loaderMessage=${this.loaderTitle}
          ></ia-itemnav-loader>
        </div>
      </div>
    `}slotChange(t,e){var n;const i=(n=t.target.assignedNodes())===null||n===void 0?void 0:n[0];this.dispatchEvent(new CustomEvent("slotChange",{detail:{slot:i,type:e}})),this.requestUpdate()}render(){var t,e;const n=this.loaded?"":"hidden",i=((e=(t=this.headerSlot)===null||t===void 0?void 0:t.assignedNodes()[0])===null||e===void 0?void 0:e.offsetHeight)||0;return Ct`
      <div id="frame" class=${this.menuClass}>
        <slot
          name="header"
          style=${`height: ${i}px`}
          @slotchange=${l=>this.slotChange(l,"header")}
        ></slot>
        <div class="menu-and-reader">
          ${this.shouldRenderMenu?this.renderSideMenu:Nt}
          <div id="reader" class=${n}>
            ${this.renderViewport}
          </div>
          ${this.loaded?Nt:this.loadingArea}
        </div>
      </div>
    `}get noTheaterView(){var t,e;return Ct`<ia-no-theater-available
      .identifier=${(e=(t=this.item)===null||t===void 0?void 0:t.metadata)===null||e===void 0?void 0:e.identifier}
      @loadingStateUpdated=${this.loadingStateUpdated}
    ></ia-no-theater-available>`}get renderViewport(){if(!this.viewAvailable)return this.noTheaterView;const t=this.loaded?"opacity: 1;":"opacity: 0;";return Ct`
      <div slot="main" style=${t}>
        <slot
          name="main"
          @slotchange=${e=>this.slotChange(e,"main")}
        ></slot>
      </div>
    `}loadingStateUpdated(t){const{loaded:e}=t.detail;this.loaded=e??!1}manageViewportFullscreen(t){const e=!!t.detail.isFullScreen;this.viewportInFullscreen=e||null;const n=new CustomEvent("fullscreenToggled",{detail:t.detail});this.dispatchEvent(n)}get shouldRenderMenu(){var t;return!!(!((t=this.menuContents)===null||t===void 0)&&t.length)}toggleMenu(t=void 0){this.menuOpened=t!==void 0?t:!this.menuOpened,this.menuOpened?this.updateComplete.then(()=>{var e,n;const i=(n=(e=this.menuSlider)===null||e===void 0?void 0:e.shadowRoot)===null||n===void 0?void 0:n.querySelector("button.close");i?.focus()}):this.updateComplete.then(()=>{var e;(e=this.toggleMenuButton)===null||e===void 0||e.focus()})}closeMenu(){this.toggleMenu(!1)}setOpenMenu(t){const{id:e}=t.detail;this.openMenu=e!==this.openMenu?e:void 0}setMenuContents(t){const e=[...t.detail];this.menuContents=e}setMenuShortcuts(t){this.menuShortcuts=[...t.detail]}manageSideMenuEvents(t){const{menuId:e,action:n}=t.detail;e&&(n==="open"?this.openShortcut(e):n==="toggle"&&(this.openMenu=e,this.toggleMenu()))}get menuToggleButton(){return Ct`
      <button
        class="toggle-menu"
        @click=${this.toggleMenu}
        title="Open side panel"
        aria-label="Open side panel"
        aria-expanded="false"
      >
        <ia-icon-ellipses aria-hidden="true"></ia-icon-ellipses>
      </button>
    `}get selectedMenuId(){return this.openMenu||""}get renderSideMenu(){return Ct`
      <nav>
        <div
          class="minimized ${al({hidden:this.menuOpened})}"
          part="minimized-menu"
        >
          ${this.shortcuts} ${this.menuToggleButton}
        </div>
        <div id="menu" class=${al({hidden:!this.menuOpened})}>
          <ia-menu-slider
            .menus=${this.menuContents}
            .selectedMenu=${this.selectedMenuId}
            @menuTypeSelected=${this.setOpenMenu}
            @menuSliderClosed=${this.closeMenu}
            manuallyHandleClose
            open
          ></ia-menu-slider>
        </div>
      </nav>
    `}openShortcut(t=""){this.openMenu=t,this.menuOpened=!0}get shortcuts(){const t=this.menuShortcuts.map(({icon:e,id:n,label:i})=>n==="fullscreen"?Ct`${e}`:Ct`
        <button
          class="shortcut ${n}"
          @click="${()=>this.openShortcut(n)}"
          title=${i}
          aria-label=${i}
          aria-expanded="false"
        >
          ${e}
        </button>
      `);return Ct`<div class="shortcuts">${t}</div>`}get menuClass(){var t,e;const n=((t=this.menuContents)===null||t===void 0?void 0:t.length)||((e=this.menuShortcuts)===null||e===void 0?void 0:e.length),i=this.menuOpened&&n?"open":"",l=this.viewportInFullscreen?"fullscreen":"";return`${i} ${l} ${this.openMenuState}`}static get styles(){const t=On`var(--menuWidth, 320px)`,e=On`var(--animationTiming, 200ms)`,n=On`transform ${e} ease-out`,i=On`var(--theaterMenuMargin, 42px)`,l=On`var(--theaterBgColor, #000)`;return On`
      :host,
      #frame,
      .menu-and-reader {
        position: relative;
        overflow: hidden;
        display: block;
      }

      :host,
      #frame,
      .loading-area,
      .loading-view {
        min-height: inherit;
        height: inherit;
      }

      slot {
        display: block;
        width: 100%;
      }

      slot * {
        display: block;
        height: inherit;
      }

      #frame {
        background-color: ${l};
        color-scheme: dark;
        display: flex;
        flex-direction: column;
      }

      #frame.fullscreen {
        position: fixed;
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
        z-index: 9;
      }

      .loading-view {
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .loading-area {
        width: 100%;
      }

      ia-itemnav-loader {
        display: block;
        width: 100%;
      }

      .hidden {
        display: none !important;
      }

      button {
        cursor: pointer;
        padding: 0;
        border: 0;
      }

      .menu-and-reader {
        position: relative;
        display: flex;
        flex: 1;
      }

      nav button {
        background: none;
      }

      nav .minimized {
        background: rgba(0, 0, 0, 0.7);
        padding-top: 6px;
        position: absolute;
        width: ${i};
        z-index: 2;
        left: 0;
        border-bottom-right-radius: 5%;
      }

      nav .minimized button {
        width: var(--iconWidth);
        height: var(--iconHeight);
        margin-bottom: 0.2rem;
        margin: auto;
        display: inline-flex;
        vertical-align: middle;
        -webkit-box-align: center;
        align-items: center;
        -webkit-box-pack: center;
        justify-content: center;
        width: ${i};
        height: ${i};
      }

      nav .minimized button > * {
        /** Prevent the icon's SVG description from stealing tooltip message */
        pointer-events: none;
      }

      nav .minimized button.toggle-menu > * {
        border: 2px solid var(--iconStrokeColor);
        border-radius: var(--iconWidth);
        width: var(--iconWidth);
        height: var(--iconHeight);
        margin: auto;
      }

      ia-icon-ellipses {
        width: var(--iconWidth);
        height: var(--iconHeight);
      }

      #menu {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        z-index: 3;
        overflow: hidden;
        transform: translateX(-${t});
        width: ${t};
        transform: translateX(calc(${t} * -1));
        transition: ${n};
      }

      #reader {
        position: relative;
        z-index: 1;
        transform: translateX(0);
        width: 100%;
        display: flex;
      }

      #reader > * {
        width: 100%;
        display: flex;
        flex: 1;
      }

      .open.overlay #reader {
        transition: none;
      }

      .open #menu {
        width: ${t};
        transform: translateX(0);
        transition: ${n};
      }

      .open.shift #reader {
        width: calc(100% - ${t});
        margin-left: ${t};
        transition: ${n};
      }
    `}};Ze([wt({type:Object,converter:r=>r&&typeof r=="string"?new Md(JSON.parse(atob(r))):r})],dn.prototype,"item",void 0);Ze([wt({type:Boolean,reflect:!0})],dn.prototype,"viewAvailable",void 0);Ze([wt({type:String})],dn.prototype,"baseHost",void 0);Ze([wt({type:Boolean})],dn.prototype,"signedIn",void 0);Ze([wt({type:Array})],dn.prototype,"menuContents",void 0);Ze([wt({type:Array})],dn.prototype,"menuShortcuts",void 0);Ze([wt({type:Boolean,reflect:!0,attribute:!0})],dn.prototype,"viewportInFullscreen",void 0);Ze([wt({type:Boolean,reflect:!0})],dn.prototype,"menuOpened",void 0);Ze([wt({type:String,reflect:!0})],dn.prototype,"openMenu",void 0);Ze([wt({attribute:!1})],dn.prototype,"modal",void 0);Ze([wt({attribute:!1})],dn.prototype,"sharedObserver",void 0);Ze([wt({type:Boolean,reflect:!0,attribute:!0})],dn.prototype,"loaded",void 0);Ze([ah()],dn.prototype,"openMenuState",void 0);Ze([mi("#frame")],dn.prototype,"frame",void 0);Ze([mi('slot[name="header"]')],dn.prototype,"headerSlot",void 0);Ze([mi('slot[name="main"]')],dn.prototype,"mainSlot",void 0);Ze([mi("ia-menu-slider")],dn.prototype,"menuSlider",void 0);Ze([mi("button.toggle-menu")],dn.prototype,"toggleMenuButton",void 0);dn=Ze([Wr("iaux-item-navigator")],dn);const vh=Tt`
<svg
  viewBox="0 0 100 100"
  xmlns="http://www.w3.org/2000/svg"
>
  <g class="fill-color">
    <path d="M70.6784759,10 L70.6784759,21.3240186 C64.5020053,21.66334 58.9104278,22.5826126 53.9037433,24.0818363 C48.8970588,25.5810601 44.8495989,27.4085163 41.7613636,29.5642049 C38.6731283,31.7198935 35.9982175,34.0552229 33.736631,36.5701929 C31.4750446,39.085163 29.8217469,41.5657574 28.776738,44.011976 C27.7317291,46.4581947 26.9173351,48.6848525 26.3335561,50.6919494 C25.7497772,52.6990464 25.4088681,54.3324462 25.3108289,55.592149 L25.2372995,57.4085163 C29.0296346,54.1661122 33.1751337,51.5524507 37.6737968,49.5675316 C42.1724599,47.5826126 46.2934492,46.3118208 50.0367647,45.7551564 C53.7800802,45.1984919 57.2571301,44.8713684 60.4679144,44.7737858 C63.6786988,44.6762031 66.1831551,44.7726769 67.9812834,45.0632069 L70.6784759,45.499002 L70.6784759,57.4051896 L100,33.3765802 L70.6784759,10 Z M76.4438503,62.4883566 L82.8609626,57.1157685 C82.9099822,57.0669772 82.9946524,57.0303837 83.1149733,57.005988 C83.2352941,56.9815924 83.4536542,56.9571967 83.7700535,56.9328011 C84.0864528,56.9084054 84.3905971,56.9449989 84.6824866,57.0425815 C84.9743761,57.1401641 85.217246,57.2854291 85.4110963,57.4783766 C85.6049465,57.671324 85.7263815,57.8409847 85.7754011,57.9873586 L85.8489305,58.2035928 L85.8489305,90 L0,90 L0,17.910845 L43.1784759,17.910845 C43.2765152,17.9596363 43.410205,18.0317143 43.5795455,18.1270792 C43.7488859,18.222444 43.9438503,18.4519849 44.1644385,18.8157019 C44.3850267,19.1794189 44.469697,19.5542249 44.4184492,19.9401198 C44.4184492,20.2794411 44.3092692,20.582169 44.0909091,20.8483034 C43.872549,21.1144378 43.6664439,21.3206919 43.4725936,21.4670659 L43.1818182,21.6134398 C40.557041,23.06609 38.2954545,24.396762 36.3970588,25.6054558 L30.7820856,29.8170326 L11.5274064,29.8170326 L11.5274064,78.1669993 L74.1811497,78.1669993 L74.1811497,65.5355955 C74.1811497,65.1009093 74.3995098,64.6407186 74.8362299,64.1550233 L76.4438503,62.4883566 Z" id="Shape"></path>
  </g>
</svg>
`;class bh extends on{static get styles(){return bt`
      :host {
        width: var(--iconWidth, 'auto');
        height: var(--iconHeight, 'auto');
      }

      .fill-color {
        fill: var(--iconFillColor);
      }

      .stroke-color {
        stroke: var(--iconStrokeColor);
      }
    `}render(){return vh}}customElements.define("ia-icon-share",bh);const yh=Tt`
<svg viewBox="0 0 34 34" xmlns="http://www.w3.org/2000/svg">
  <path d="m31.5297453 8.76273313c-.3135031.40766104-.7447036.83083673-1.2936015 1.26952707-.5488979.4386904-.9169698.7837578-1.1042157 1.0352022.1562166 2.319709-.1417719 4.5297454-.8939653 6.6301092-.7521935 2.1003638-1.8023754 3.9182538-3.1505457 5.45367-1.3481704 1.5354162-2.9627648 2.8284828-4.8437835 3.8791996-1.8810186 1.0507169-3.8321207 1.7483416-5.8533062 2.092874s-4.1215493.2894286-6.30109136-.1653114c-2.17954205-.45474-4.2092874-1.3401455-6.08923604-2.6562165 2.72737.4697196 5.67408517-.2514445 8.8401455-2.1634924-3.0719024-.7521935-4.88979241-2.2881447-5.45367-4.6078537 1.12882516.0631287 1.86550396.0631287 2.21003638 0-2.91568586-1.2850417-4.38904344-3.3693558-4.42007276-6.2529424.21934517.0310293.53284828.1487267.94050931.3530922s.78375775.3060133 1.12829017.3049433c-.81532206-.7211641-1.41076396-1.9045581-1.7863257-3.5501819-.37556173-1.64562376-.17173122-3.17355015.61149155-4.58377912 1.81789001 1.88101862 3.6908838 3.36989086 5.61898138 4.46661672 1.92809757 1.0967259 4.22426707 1.7547614 6.88850847 1.9741066-.2503745-1.1908838-.1722662-2.32719882.2343248-3.40894502.4065911-1.0817462 1.0416221-1.93612241 1.9050931-2.56312861.863471-.62700621 1.8114702-1.0817462 2.8439975-1.36421999 1.0325272-.28247378 2.0827091-.27444896 3.1505456.02407447s1.9767815.87042585 2.726835 1.71570726c1.3791997-.37663172 2.6802911-.87845068 3.9032742-1.50545688-.0310293.37663171-.1407019.74470361-.3290178 1.1042157-.1883158.35951209-.3530922.62593623-.4943291.79927242s-.3841216.4317355-.728654.77519795c-.3445324.34346244-.5638776.57832227-.6580355.70457949.2193452-.09415792.6895998-.23539482 1.410764-.42371067.7211641-.18831586 1.2069334-.39214638 1.4573079-.61149155 0 .44350524-.1567516.86668093-.4702547 1.27434196z" class="fill-color" />
</svg>
`;class wh extends on{static get styles(){return bt`
      :host {
        width: var(--iconWidth, 'auto');
        height: var(--iconHeight, 'auto');
      }

      .fill-color {
        fill: var(--iconFillColor);
      }

      .stroke-color {
        stroke: var(--iconStrokeColor);
      }
    `}render(){return yh}}customElements.define("ia-icon-twitter",wh);const kh=Tt`
<svg viewBox="0 0 34 34" xmlns="http://www.w3.org/2000/svg">
  <path d="m30.91057 19.2442068.2670004-5.3339402h-5.7329237c-.0890001-3.4962895.25183-5.42243459 1.0224903-5.77843514.3560005-.17800028.8004955-.28925046 1.333485-.33375053s1.0442346-.0520853 1.5337353-.02275571c.4895008.02932959 1.045246.01466479 1.6672356-.04399439.0890001-1.59997977.1335002-3.24445961.1335002-4.93343953-2.1633102-.20732987-3.6742898-.28115953-4.5329389-.22148898-2.8146294.17800028-4.7847688 1.25965538-5.9104183 3.2449653-.1780003.3256596-.3261653.68873971-.444495 1.08924034-.1183298.40050062-.2144095.76358074-.2882391 1.08924034-.0738297.32565959-.125915.7848194-.1562559 1.37747942-.030341.59266002-.052591 1.04474028-.0667501 1.35624078-.0141592.3115005-.0217444.8449956-.0227558 1.6004854v1.5777298h-3.8229605v5.3339401h3.8669549v14.622824h5.8224296c0-.3560006-.0146648-1.6819003-.0439944-3.9776994-.0293296-2.295799-.0515796-4.2957737-.0667501-5.9999241s-.0075853-3.2525506.0227557-4.6452005h5.4219289z" class="fill-color" />
</svg>
`;class xh extends on{static get styles(){return bt`
      :host {
        width: var(--iconWidth, 'auto');
        height: var(--iconHeight, 'auto');
      }

      .fill-color {
        fill: var(--iconFillColor);
      }

      .stroke-color {
        stroke: var(--iconStrokeColor);
      }
    `}render(){return kh}}customElements.define("ia-icon-facebook",xh);const Sh=Tt`
<svg viewBox="0 0 34 34" xmlns="http://www.w3.org/2000/svg">
  <path d="m8.50321407 8.54544475v5.32088575c.15641786.0310693.6819176.0310693 1.57649923 0 .8945816-.0310693 1.3574071.0160703 1.3884764.1414189.0942792 1.5695354.1333837 3.2253149.1173133 4.9673385-.0160703 1.7420236-.0316049 3.3426283-.0466039 4.8018141s.2046288 2.824628.6588835 4.0963267c.4542546 1.2716986 1.1999178 2.2209194 2.2369897 2.8476622 1.2556283.784232 2.9896167 1.207953 5.2019653 1.271163 2.2123485.0632099 4.1659648-.2506972 5.8608487-.9417213-.0310693-.3449764-.0230341-1.4045467.0241055-3.1787109.0471397-1.7741643-.0080351-2.75499-.1655244-2.9424772-3.5472571 1.0360005-5.697467.6904885-6.4506298-1.0365361-.7220934-1.6638147-.8635123-4.9909084-.4242566-9.981281v-.046604h6.7318605v-5.32088568h-6.7318605v-6.54383772h-4.0497228c-.2828378 1.28669763-.6122795 2.35376743-.9883252 3.20120941-.3760457.84744199-.98029 1.60060471-1.812733 2.25948817-.832443.65888347-1.87594303 1.01993018-3.1305 1.08314014z" class="fill-color" />
</svg>
`;class Ch extends on{static get styles(){return bt`
      :host {
        width: var(--iconWidth, 'auto');
        height: var(--iconHeight, 'auto');
      }

      .fill-color {
        fill: var(--iconFillColor);
      }

      .stroke-color {
        stroke: var(--iconStrokeColor);
      }
    `}render(){return Sh}}customElements.define("ia-icon-tumblr",Ch);const _h=Tt`
<svg viewBox="0 0 34 34" xmlns="http://www.w3.org/2000/svg">
  <path d="m11.9051049 30.5873434.653491-1.0742755.4207845-.839975c.2805229-.591861.5371377-1.2533214.7698443-1.9843813.2327065-.7310599.4659444-1.6029125.6997135-2.6155579.2337692-1.0126455.4128151-1.752206.5371377-2.2186817.0308151.030815.0775689.0855382.1402615.1641697.0626927.0786314.1094465.1333547.1402615.1641697.1243227.1870153.2178304.311338.280523.372968 1.1210293.964829 2.3817888 1.4631823 3.7822785 1.4950599 1.4939973 0 2.8790795-.3426843 4.1552465-1.0280529 2.1166733-1.1826593 3.6733633-3.1128487 4.6700699-5.7905679.4048457-1.1518444.6848374-2.5996192.8399751-4.3433245.1243226-1.587505-.0781002-3.0974411-.6072685-4.5298084-.903199-2.36638128-2.5528653-4.20306294-4.948999-5.51004497-1.276167-.65349101-2.5990879-1.05833667-3.9687625-1.21453696-1.525875-.21783034-3.1293188-.17107651-4.8103315.14026149-2.7701643.52916833-5.02709913 1.743174-6.77080442 3.64201699-1.99235065 2.14748836-2.98852598 4.62225355-2.98852598 7.42429545 0 2.9571797.9494215 5.0584455 2.84826449 6.3037975l.83997504.4207845c.12432268 0 .22526845.0154075.3028373.0462225s.1551377.0074381.23270656-.0701308c.07756885-.0775688.13229208-.1243226.16416969-.1402614s.07066204-.0860696.11635328-.2103923c.04569124-.1243226.07703756-.2098609.09403895-.2566147.01700139-.0467539.04834771-.1476996.09403895-.3028373s.06906816-.2486454.07013074-.280523l.14026149-.5132295c.06269263-.311338.09403895-.5291684.09403895-.653491-.03081502-.1243227-.12432268-.2799917-.28052297-.467007-.15620029-.1870154-.23376915-.2959305-.23270656-.3267455-.62267599-.8096914-.9494215-1.7904592-.98023652-2.9423035-.03081502-1.55669.28052297-2.9731185.93401399-4.24928547 1.18265932-2.45882635 3.17501002-3.93741618 5.97705192-4.43576949 1.6183201-.311338 3.1356943-.25661476 4.5521228.16416969 1.4164285.42078446 2.5135496 1.09765239 3.2913633 2.03060379.8405063 1.02752164 1.3229208 2.28828114 1.4472435 3.78227848.1243227 1.4004897-.0313463 2.9725872-.467007 4.7162925-.3740306 1.3696746-.9186065 2.5528653-1.6337275 3.5495719-.9967066 1.245352-2.0863896 1.8834355-3.269049 1.9142505-1.7118277.0626926-2.7547568-.6375522-3.1287874-2.1007345-.0935077-.4664757 0-1.2134744.2805229-2.240996.7469987-2.5842117 1.1359055-3.9384788 1.1667206-4.0628015.1870153-1.0275216.2024228-1.7904591.0462225-2.2888124-.1870153-.65349104-.5759222-1.15928246-1.1667205-1.51737429-.5907984-.35809182-1.2756357-.39687625-2.054512-.11635327-1.1826594.43566067-1.9610044 1.40048968-2.335035 2.89448706-.311338 1.306982-.2491767 2.6299028.186484 3.9687625 0 .0626926.0313463.1402615.094039.2327065.0626926.0924451.0940389.1700139.0940389.2327066 0 .0935076-.0313463.2491766-.0940389.467007-.0626927.2178303-.094039.3580918-.094039.4207844-.0935076.4356607-.3038999 1.3308903-.6311767 2.6856887-.3272768 1.3547985-.5838915 2.3897582-.7698443 3.1048793-.7778136 3.2068876-1.12049796 5.5881451-1.02805289 7.1437725l.37296809 2.7558194c.653491-.591861 1.2294131-1.2299445 1.7277664-1.9142505z" class="fill-color" />
</svg>
`;class Ph extends on{static get styles(){return bt`
      :host {
        width: var(--iconWidth, 'auto');
        height: var(--iconHeight, 'auto');
      }

      .fill-color {
        fill: var(--iconFillColor);
      }

      .stroke-color {
        stroke: var(--iconStrokeColor);
      }
    `}render(){return _h}}customElements.define("ia-icon-pinterest",Ph);const Eh=Tt`
<svg viewBox="0 0 34 34" xmlns="http://www.w3.org/2000/svg">
  <path d="m32 7.04156803v19.91686397c0 .5752421-.4763773 1.041568-1.0640184 1.041568h-27.87196316c-.58764116 0-1.06401844-.4663259-1.06401844-1.041568v-19.91686397c0-.57524214.47637728-1.04156803 1.06401844-1.04156803h27.87196316c.5876411 0 1.0640184.46632589 1.0640184 1.04156803zm-26.25039901 1.19676167 10.04327011 10.1323738c.5135662.4194048.8817166.6291071 1.1044511.6291071.1198794 0 .2695514-.0503424.4490158-.1510273.1794644-.100685.3291364-.2013699.4490158-.3020548l.1798191-.1510273 10.1198794-10.15841306zm16.77212271 9.7303286 6.8831353 6.7889404v-13.5778809zm-17.92871075-6.6379131v13.350819l6.78098955-6.6629107zm22.09008685 14.2059464-5.9074304-5.8588202-.9757049.9551179-.3594018.3295984c-.0342324.0304241-.0665646.0587822-.0969964.0850743l-.1597867.1329606c-.0684912.0540844-.1198794.0895749-.1541644.1064714-.6674943.3687151-1.3523675.5530727-2.0546196.5530727-.65047 0-1.3782586-.218035-2.1833659-.6541048l-.6682036-.4520405-1.0278418-1.0311524-5.95850326 5.832781z" class="fill-color" />
</svg>
`;class Th extends on{static get styles(){return bt`
      :host {
        width: var(--iconWidth, 'auto');
        height: var(--iconHeight, 'auto');
      }

      .fill-color {
        fill: var(--iconFillColor);
      }

      .stroke-color {
        stroke: var(--iconStrokeColor);
      }
    `}render(){return Eh}}customElements.define("ia-icon-email",Th);const Oh=Tt`
<svg viewBox="0 0 34 34" xmlns="http://www.w3.org/2000/svg">
  <path d="m7.80511706 12.3659763c1.2669254-2.2579539 4.09819784-2.9949938 6.41200864-1.7733458l.2295791.12871 1.6067188.9559859 3.5467013-6.31849361c1.2682451-2.26030597 4.104098-2.99652769 6.4192376-1.76952182l.2223501.12488594 3.2168204 1.91103915c2.2770002 1.3527136 3.1866331 4.21502324 2.0564431 6.51290984l-.1198433.2278304-5.2002499 9.2680474c-1.2669254 2.2579539-4.0981978 2.9949938-6.4120086 1.7733458l-.2295791-.12871-1.6096554-.9558482-3.5437647 6.3183559c-1.2682451 2.260306-4.104098 2.9965277-6.41923761 1.7695218l-.22235013-.1248859-3.21682032-1.9110392c-2.27700024-1.3527136-3.18663314-4.2150232-2.05644312-6.5129098l.11984332-.2278304zm13.93955474-5.73311741-3.563271 6.35055051c1.889633 1.4530595 2.5776248 4.0429866 1.5410255 6.156875l-.1223014.2328355-.4183304.7430134 1.6096554.9558483c1.1431442.6791157 2.5155496.3977368 3.1667361-.5628389l.0921501-.1491451 5.2002498-9.2680474c.5752467-1.0252226.2110342-2.4011579-.8559335-3.14755806l-.1742742-.11247814-3.2168203-1.91103915c-1.1402863-.67741793-2.5086889-.39913772-3.1618387.55564729zm-11.79500786 7.00714351-5.20024982 9.2680474c-.57524673 1.0252226-.21103426 2.4011579.85593348 3.1475581l.17427416.1124781 3.21682032 1.9110392c1.14028632.6774179 2.50868892.3991377 3.16183872-.5556473l.0970474-.1563368 3.5622708-6.3513198c-1.8888875-1.4532134-2.5764504-4.042623-1.5400057-6.1561456l.1222818-.2327956.4153938-.7428758-1.6067188-.9559859c-1.1431442-.6791157-2.5155496-.3977368-3.1667361.5628389zm6.97653866 1.5796652-.3817806.6812386c-.5117123.9119895-.2800268 2.1014993.528439 2.8785267l.382717-.6803391c.5119098-.9123415.2798478-2.1024176-.5293754-2.8794262z" class="fill-color" />
</svg>
`;class Ah extends on{static get styles(){return bt`
      :host {
        width: var(--iconWidth, 'auto');
        height: var(--iconHeight, 'auto');
      }

      .fill-color {
        fill: var(--iconFillColor);
      }

      .stroke-color {
        stroke: var(--iconStrokeColor);
      }
    `}render(){return Oh}}customElements.define("ia-icon-link",Ah);const ul=r=>{const t=r.currentTarget,e=t.querySelector("textarea"),n=t.querySelector("small");e.select(),document.execCommand("copy"),e.blur(),n.classList.add("visible"),clearTimeout(n.timeout),n.timeout=setTimeout(()=>n.classList.remove("visible"),4e3)},Mh=Ct`<ia-icon-share
  style="width: var(--iconWidth); height: var(--iconHeight);"
></ia-icon-share>`;let sr=class extends Hn{constructor(){super(...arguments),this.baseHost="archive.org",this.creator="",this.description="",this.embedOptionsVisible=!1,this.identifier="",this.sharingOptions=[],this.type="",this.renderHeader=!1,this.fileSubPrefix=""}updated(t){t.has("sharingOptions")&&!this.sharingOptions.length&&this.loadProviders()}loadProviders(){let t=`https://${this.baseHost}/details/${this.identifier}`;this.fileSubPrefix&&(t+=`/${this.fileSubPrefix}`);const e=[this.description,this.creator,"Free Download, Borrow, and Streaming","Internet Archive"].filter(Boolean).join(" : ");this.sharingOptions=[{name:"Twitter",icon:Ct`<ia-icon-twitter aria-hidden="true"></ia-icon-twitter>`,url:`https://twitter.com/intent/tweet?${new URLSearchParams({url:t,text:e,via:"internetarchive"})}`},{name:"Facebook",icon:Ct`<ia-icon-facebook aria-hidden="true"></ia-icon-facebook>`,url:`https://www.facebook.com/sharer/sharer.php?${new URLSearchParams({u:t})}`},{name:"Tumblr",icon:Ct`<ia-icon-tumblr aria-hidden="true"></ia-icon-tumblr>`,url:`https://www.tumblr.com/widgets/share/tool/preview?${new URLSearchParams({posttype:"link",canonicalUrl:t,title:e})}`},{name:"Pinterest",icon:Ct`<ia-icon-pinterest aria-hidden="true"></ia-icon-pinterest>`,url:`http://www.pinterest.com/pin/create/button/?${new URLSearchParams({url:t,description:e})}`},{name:"Email",icon:Ct`<ia-icon-email aria-hidden="true"></ia-icon-email>`,url:`mailto:?${new URLSearchParams({subject:e,body:t})}`}]}get iframeEmbed(){return`<iframe
      src="https://${this.baseHost}/embed/${this.identifier}"
      width="560" height="384" frameborder="0"
      webkitallowfullscreen="true" mozallowfullscreen="true" allowfullscreen
    ></iframe>`}get bbcodeEmbed(){return`[archiveorg ${this.identifier} width=560 height=384 frameborder=0 webkitallowfullscreen=true mozallowfullscreen=true]`}get helpURL(){return`https://${this.baseHost}/help/audio.php?identifier=${this.identifier}`}get header(){const t=Ct`<header><h3>Share this ${this.type}</h3></header>`;return this.renderHeader?t:Nt}render(){return Ct`
      ${this.header}
      <div>
        ${this.sharingOptions.map(t=>Ct` <a class="share-option" href="${t.url}" target="_blank">
              ${t.icon} ${t.name}
            </a>`)}
        <details>
          <summary class="share-option">
            <ia-icon-link aria-hidden="true"></ia-icon-link>
            Get an embeddable link
          </summary>
          <div class="embed">
            <h4>Embed</h4>
            <div class="code" @click=${ul}>
              <textarea readonly>${this.iframeEmbed}</textarea>
              <small>Copied to clipboard</small>
            </div>
            <h4>
              Embed for wordpress.com hosted blogs and archive.org item
              &lt;description&gt; tags
            </h4>
            <div class="code" @click=${ul}>
              <textarea readonly>${this.bbcodeEmbed}</textarea>
              <small>Copied to clipboard</small>
            </div>
            <p>
              Want more?
              <a href=${this.helpURL}
                >Advanced embedding details, examples, and help</a
              >!
            </p>
          </div>
        </details>
      </div>
    `}get providerIcon(){return Ct`<ia-icon-share
      style="width: var(--iconWidth); height: var(--iconHeight);"
    ></ia-icon-share>`}static get styles(){return On`
      :host {
        display: block;
        height: 100%;
        overflow-y: auto;
        font-size: 1.4rem;
        box-sizing: border-box;
      }

      header {
        display: flex;
        align-items: baseline;
      }

      h3 {
        padding: 0;
        margin: 0 1rem 0 0;
        font-size: 1.6rem;
      }

      h4 {
        font-size: 1.4rem;
      }

      :host > div {
        padding: 1rem 0;
      }

      .share-option {
        display: block;
        padding: 0.5rem 0;
        font-size: 1.6rem;
        text-decoration: none;
        color: var(--shareLinkColor);
        cursor: pointer;
        transition: background-color 0.2s;
        border-radius: 6px;
      }

      .share-option:hover {
        background-color: rgba(255, 255, 255, 0.05);
      }

      .share-option > * {
        display: inline-block;
        padding: 0.2rem;
        margin-right: 1rem;
        vertical-align: middle;
        border: 1px solid var(--shareIconBorder);
        border-radius: 7px;
        background: var(--shareIconBg);
      }

      /* Hide the triangle that appears on details tags */
      summary::marker {
        content: '';
      }

      summary::-webkit-details-marker {
        display: none;
      }

      .embed {
        padding-right: 5px;
      }

      .embed a {
        color: var(--shareLinkColor);
      }

      .code {
        position: relative;
      }

      textarea {
        display: block;
        width: 100%;
        height: 120px;
        padding: 0.8rem 1rem;
        box-sizing: border-box;
        resize: none;
        cursor: pointer;
        font:
          normal 1.4rem 'Helvetica Neue',
          Helvetica,
          Arial,
          sans-serif;
        color: var(--textareaColor, #fff);
        background: var(--textareaBg, #151515);
      }

      small {
        position: absolute;
        bottom: 0;
        left: 0;
        height: 3rem;
        padding: 0.5rem 1rem;
        box-sizing: border-box;
        font:
          normal 1.2rem/2rem 'Helvetica Neue',
          Helvetica,
          Arial,
          sans-serif;
        color: var(--textareaBg, #151515);
        background: var(--textareaColor, #fff);
        opacity: 0;
        transition: opacity 300ms linear;
      }
      small.visible {
        opacity: 1;
      }
    `}};Ze([wt({type:String})],sr.prototype,"baseHost",void 0);Ze([wt({type:String})],sr.prototype,"creator",void 0);Ze([wt({type:String})],sr.prototype,"description",void 0);Ze([wt({type:Boolean})],sr.prototype,"embedOptionsVisible",void 0);Ze([wt({type:String})],sr.prototype,"identifier",void 0);Ze([wt({type:Array})],sr.prototype,"sharingOptions",void 0);Ze([wt({type:String})],sr.prototype,"type",void 0);Ze([wt({type:Boolean})],sr.prototype,"renderHeader",void 0);Ze([wt({type:String})],sr.prototype,"fileSubPrefix",void 0);sr=Ze([Wr("iaux-in-share-panel")],sr);const{I:Ih}=rh,cl=()=>document.createComment(""),vo=(r,t,e)=>{var n;const i=r._$AA.parentNode,l=t===void 0?r._$AB:t._$AA;if(e===void 0){const u=i.insertBefore(cl(),l),h=i.insertBefore(cl(),l);e=new Ih(u,h,r,r.options)}else{const u=e._$AB.nextSibling,h=e._$AM,v=h!==r;if(v){let b;(n=e._$AQ)===null||n===void 0||n.call(e,r),e._$AM=r,e._$AP!==void 0&&(b=r._$AU)!==h._$AU&&e._$AP(b)}if(u!==l||v){let b=e._$AA;for(;b!==u;){const w=b.nextSibling;i.insertBefore(b,l),b=w}}}return e},ai=(r,t,e=r)=>(r._$AI(t,e),r),Lh={},Rh=(r,t=Lh)=>r._$AH=t,$h=r=>r._$AH,Ws=r=>{var t;(t=r._$AP)===null||t===void 0||t.call(r,!1,!0);let e=r._$AA;const n=r._$AB.nextSibling;for(;e!==n;){const i=e.nextSibling;e.remove(),e=i}};const dl=(r,t,e)=>{const n=new Map;for(let i=t;i<=e;i++)n.set(r[i],i);return n},jh=Bc(class extends Dc{constructor(r){if(super(r),r.type!==jc.CHILD)throw Error("repeat() can only be used in text expressions")}ct(r,t,e){let n;e===void 0?e=t:t!==void 0&&(n=t);const i=[],l=[];let u=0;for(const h of r)i[u]=n?n(h,u):u,l[u]=e(h,u),u++;return{values:l,keys:i}}render(r,t,e){return this.ct(r,t,e).values}update(r,[t,e,n]){var i;const l=$h(r),{values:u,keys:h}=this.ct(t,e,n);if(!Array.isArray(l))return this.ut=h,u;const v=(i=this.ut)!==null&&i!==void 0?i:this.ut=[],b=[];let w,x,P=0,O=l.length-1,I=0,R=u.length-1;for(;P<=O&&I<=R;)if(l[P]===null)P++;else if(l[O]===null)O--;else if(v[P]===h[I])b[I]=ai(l[P],u[I]),P++,I++;else if(v[O]===h[R])b[R]=ai(l[O],u[R]),O--,R--;else if(v[P]===h[R])b[R]=ai(l[P],u[R]),vo(r,b[R+1],l[P]),P++,R--;else if(v[O]===h[I])b[I]=ai(l[O],u[I]),vo(r,l[P],l[O]),O--,I++;else if(w===void 0&&(w=dl(h,I,R),x=dl(v,P,O)),w.has(v[P]))if(w.has(v[O])){const B=x.get(h[I]),z=B!==void 0?l[B]:null;if(z===null){const W=vo(r,l[P]);ai(W,u[I]),b[I]=W}else b[I]=ai(z,u[I]),vo(r,l[P],z),l[B]=null;I++}else Ws(l[O]),O--;else Ws(l[P]),P++;for(;I<=R;){const B=vo(r,b[R+1]);ai(B,u[I]),b[I++]=B}for(;P<=O;){const B=l[P++];B!==null&&Ws(B)}return this.ut=h,Rh(r,b),qr}}),Bh=Ct`
  <svg
    name="sort-asc"
    height="18"
    viewBox="0 0 18 18"
    width="18"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g fill="none" fill-rule="evenodd">
      <path
        d="m2.32514544 8.30769231.7756949-2.08468003h2.92824822l.75630252 2.08468003h1.01809955l-2.70523594-6.92307693h-1.01809955l-2.69553976 6.92307693zm3.41305753-2.86037492h-2.34647705l1.17323853-3.22883h.01939237z"
        fill="#fff"
        fill-rule="nonzero"
      />
      <path
        d="m7.1689722 16.6153846v-.7756949h-4.4117647l4.29541047-5.3716871v-.77569491h-5.06140918v.77569491h3.97543633l-4.30510666 5.3716871v.7756949z"
        fill="#fff"
        fill-rule="nonzero"
      />
      <path
        d="m10.3846154 11.0769231 2.7692308 5.5384615 2.7692307-5.5384615m-2.7692307 4.1538461v-13.15384612"
        stroke="#fff"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="1.661538"
        transform="matrix(1 0 0 -1 0 18.692308)"
      />
    </g>
  </svg>
`,Dh=Ct`
  <svg
    name="sort-desc"
    height="18"
    viewBox="0 0 18 18"
    width="18"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g fill="none" fill-rule="evenodd">
      <path
        d="m2.32514544 8.30769231.7756949-2.08468003h2.92824822l.75630252 2.08468003h1.01809955l-2.70523594-6.92307693h-1.01809955l-2.69553976 6.92307693zm3.41305753-2.86037492h-2.34647705l1.17323853-3.22883h.01939237z"
        fill="#fff"
        fill-rule="nonzero"
      />
      <path
        d="m7.1689722 16.6153846v-.7756949h-4.4117647l4.29541047-5.3716871v-.77569491h-5.06140918v.77569491h3.97543633l-4.30510666 5.3716871v.7756949z"
        fill="#fff"
        fill-rule="nonzero"
      />
      <path
        d="m10.3846154 11.0769231 2.7692308 5.5384615 2.7692307-5.5384615m-2.7692307 4.1538461v-13.15384612"
        stroke="#fff"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="1.661538"
      />
    </g>
  </svg>
`,Nh=Ct`
  <svg
    name="sort-neutral"
    height="18"
    viewBox="0 0 18 18"
    width="18"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g fill="#fff" fill-rule="evenodd">
      <path
        d="m2.32514544 8.30769231.7756949-2.08468003h2.92824822l.75630252 2.08468003h1.01809955l-2.70523594-6.92307693h-1.01809955l-2.69553976 6.92307693zm3.41305753-2.86037492h-2.34647705l1.17323853-3.22883h.01939237z"
        fill-rule="nonzero"
      />
      <path
        d="m7.1689722 16.6153846v-.7756949h-4.4117647l4.29541047-5.3716871v-.77569491h-5.06140918v.77569491h3.97543633l-4.30510666 5.3716871v.7756949z"
        fill-rule="nonzero"
      />
      <circle cx="13" cy="9" r="2" />
    </g>
  </svg>
`,zh=Ct`
  <svg
    height="24"
    viewBox="0 0 24 24"
    width="24"
    xmlns="http://www.w3.org/2000/svg"
    aria-labelledby="volumesTitleID volumesDescID"
  >
    <title id="volumesTitleID">Viewable Files</title>
    <g fill="#ffffff">
      <path
        fill="#ffffff"
        d="m9.83536396 0h10.07241114c.1725502.47117517.3378411.76385809.4958725.87804878.1295523.11419069.3199719.1998337.5712586.25692905.2512868.05709534.4704647.08564301.6575337.08564301h.2806036v15.24362526h-4.3355343v3.8106985h-4.44275v3.7250554h-12.01318261c-.27306495 0-.50313194-.085643-.69020098-.256929-.18706903-.1712861-.30936193-.3425721-.36687867-.5138581l-.06449694-.2785477v-14.2159091c0-.32815965.08627512-.5922949.25882537-.79240577.17255024-.20011086.34510049-.32150776.51765073-.36419068l.25882537-.0640244h3.36472977v-2.54767184c0-.31374722.08627513-.57067627.25882537-.77078714.17255025-.20011086.34510049-.32150776.51765074-.36419068l.25882536-.06402439h3.36472978v-2.56929047c0-.32815964.08627512-.5922949.25882537-.79240576.17255024-.20011087.34510049-.31430156.51765073-.34257207zm10.78355264 15.6294346v-13.53076498c-.2730649-.08536585-.4456152-.16380266-.5176507-.23531042-.1725502-.1424612-.2730649-.27078714-.3015441-.38497783v13.36031043h-9.87808272c0 .0144124-.02149898.0144124-.06449694 0-.04299795-.0144124-.08962561.006929-.13988296.0640244-.05025735.0570953-.07538603.1427383-.07538603.256929s.02149898.210643.06449694.289357c.04299795.078714.08599591.1322062.12899387.1604767l.06449693.0216187h10.71905571zm-10.2449613-2.4412417h7.98003v-11.60421286h-7.98003zm1.6827837-9.41990022h4.6153002c.1725502 0 .3199718.05349224.4422647.16047672s.1834393.23891353.1834393.39578714c0 .15687362-.0611464.28519956-.1834393.38497783s-.2697145.1496674-.4422647.1496674h-4.6153002c-.1725503 0-.3199719-.04988913-.4422647-.1496674-.1222929-.09977827-.1834394-.22810421-.1834394-.38497783 0-.15687361.0611465-.28880266.1834394-.39578714.1222928-.10698448.2697144-.16047672.4422647-.16047672zm-6.08197737 13.50997782h7.72120467v-.8131929h-3.79610541c-.27306495 0-.49950224-.085643-.67931188-.256929-.17980964-.1712861-.29847284-.3425721-.35598958-.5138581l-.06449694-.2785477v-10.02023282h-2.82530086zm6.77217827-11.36890243h3.2139578c.1295522 0 .240956.05709534.3342113.17128603.0932554.11419069.139883.24972284.139883.40659645 0 .15687362-.0466276.28880267-.139883.39578714-.0932553.10698448-.2046591.16047672-.3342113.16047672h-3.2139578c-.1295523 0-.2373264-.05349224-.3233223-.16047672-.0859959-.10698447-.1289938-.23891352-.1289938-.39578714 0-.15687361.0429979-.29240576.1289938-.40659645s.19377-.17128603.3233223-.17128603zm-11.15043132 15.11557653h7.69942646v-.7491685h-3.79610539c-.25854616 0-.48135376-.0892462-.66842279-.2677384-.18706904-.1784922-.30936193-.3605876-.36687868-.546286l-.06449694-.2569291v-10.04101994h-2.80352266zm14.62237682-4.5606985h-.8191949v2.1410754h-9.89986085s-.04299796.0285477-.12899387.085643c-.08599592.0570954-.12201369.1427384-.10805331.2569291 0 .1141907.01786928.210643.05360784.289357.03573856.0787139.07538603.125.1189424.138858l.06449694.0432373h10.71905575v-2.9542683zm-4.3991936 3.8106985h-.8191949v2.077051h-9.8563045c0 .0144124-.02149898.0144124-.06449694 0-.04299795-.0144125-.08962561.0105321-.13988296.0748337-.05025735.0643015-.07538603.1607538-.07538603.289357 0 .1141906.02149898.2070399.06449694.2785476.04299795.0715078.08599591.1141907.12899387.1280488l.06449693.0216186h10.69811519v-2.8686252z"
      />
    </g>
  </svg>
`;let To=class extends Hn{constructor(){super(...arguments),this.fileListRaw=[],this.fileListSorted=[],this.sortOrderBy="default"}render(){return Ct`<div class="sort-multi-file-list">${this.sortButton}</div>`}get sortButton(){return{default:Ct`
        <button
          class="sort-by neutral-icon"
          aria-label="Sort volumes in initial order"
          @click=${()=>this.sortVolumes("title_asc")}
        >
          ${Nh}
        </button>
      `,title_asc:Ct`
        <button
          class="sort-by asc-icon"
          aria-label="Sort volumes in ascending order"
          @click=${()=>this.sortVolumes("title_desc")}
        >
          ${Bh}
        </button>
      `,title_desc:Ct`
        <button
          class="sort-by desc-icon"
          aria-label="Sort volumes in descending order"
          @click=${()=>this.sortVolumes("default")}
        >
          ${Dh}
        </button>
      `}[this.sortOrderBy]}sortVolumes(t){this.sortOrderBy=t;let e=[];e=this.fileListRaw.sort((n,i)=>t==="title_asc"?n.title.localeCompare(i.title):t==="title_desc"?i.title.localeCompare(n.title):n.orig_sort-i.orig_sort),this.dispatchEvent(new CustomEvent("fileListSorted",{detail:{sortType:t,sortedFiles:e},bubbles:!0,composed:!0})),this.fileListSorted=e}static get styles(){return On`
      button.sort-by {
        padding: 0px;
        background-color: transparent;
        border: 0px;
        --iconWidth: var(--menuSliderHeaderIconWidth);
        --iconHeight: var(--menuSliderHeaderIconHeight);
      }
    `}};Ze([wt({type:Array})],To.prototype,"fileListRaw",void 0);Ze([wt({type:Array})],To.prototype,"fileListSorted",void 0);Ze([wt({type:String,reflect:!0})],To.prototype,"sortOrderBy",void 0);To=Ze([Wr("iaux-in-sort-files-button")],To);let gi=class extends Hn{constructor(){super(...arguments),this.baseHost="archive.org",this.sortOrderBy="default",this.subPrefix="",this.fileList=[],this.addSortToUrl=!1}firstUpdated(){const t=this.shadowRoot.querySelector(".content.active");setTimeout(()=>{t?.scrollIntoViewIfNeeded?t?.scrollIntoViewIfNeeded(!0):t?.scrollIntoView({behavior:"smooth",block:"nearest",inline:"nearest"})},350)}volumeItemWithImageTitle(t){const e=this.fileUrl(t);return Ct`
      <li class="content active">
        <div class="separator"></div>
        <a class="container" href="${e}">
          <div class="image">
            <img src="${t.image}" alt="preview" />
          </div>
          <div class="text">
            <p class="item-title">${t.title}</p>
            <small>by: ${t.author}</small>
          </div>
        </a>
      </li>
    `}fileUrl(t){const e=`//${this.baseHost}${t.url_path}`;let n=e;return this.addSortToUrl&&(n=this.sortOrderBy==="default"?`${e}`:`${e}?sort=${this.sortOrderBy}`),n}get pdfLabel(){return Ct`<span class="pdf-label"
      ><span class="sr-only">view this</span> PDF</span
    >`}fileLi(t){var e;const n=this.subPrefix===t.file_subprefix?" active":"",i=this.fileUrl(t),l=((e=t.file_source)!==null&&e!==void 0?e:"").match(/^[^+]+\.pdf$/i);return Ct`
      <li>
        <div class="separator"></div>
        <div class="content${n}">
          <a href=${i}>
            <p class="item-title">
              ${t.title}${l?this.pdfLabel:Nt}
            </p>
          </a>
        </div>
      </li>
    `}get fileListTemplate(){const t=jh(this.fileList,e=>e?.file_prefix,this.fileLi.bind(this));return Ct`
      <ul>
        ${t}
        <div class="separator"></div>
      </ul>
    `}render(){return Ct` ${this.fileList.length?this.fileListTemplate:Nt} `}static get styles(){return On`
      :host {
        display: block;
        overflow-y: auto;
        box-sizing: border-box;
        color: var(--primaryTextColor);
        margin-top: 14px;
        margin-bottom: 2rem;
        --activeBorderWidth: 2px;
      }

      a {
        color: #ffffff;
        text-decoration: none;
      }

      img {
        width: 35px;
        height: 45px;
      }

      ul {
        padding: 0;
        list-style: none;
        margin: var(--activeBorderWidth) 0.5rem 1rem 0;
      }

      ul > li:first-child .separator {
        display: none;
      }

      li {
        cursor: pointer;
        position: relative;
      }

      li .content {
        padding: 2px 0 4px 2px;
        border: var(--activeBorderWidth) solid transparent;
        padding: 0.2rem 0 0.4rem 0.2rem;
      }

      li .content.active {
        border: var(--activeBorderWidth) solid #538bc5;
      }

      li.content a {
        display: flex;
      }

      small {
        font-style: italic;
        white-space: initial;
      }

      .container {
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .item-title {
        margin-block-start: 0em;
        margin-block-end: 0em;
        font-size: 14px;
        font-weight: bold;
        word-wrap: break-word;
        padding-left: 5px;
      }

      .separator {
        background-color: var(--secondaryBGColor);
        width: 98%;
        margin: 1px auto;
        height: 1px;
      }

      .text {
        padding-left: 10px;
      }

      .icon {
        display: inline-block;
        width: 14px;
        height: 14px;
        margin-left: 0.7rem;
        border: 1px solid var(--primaryTextColor);
        border-radius: 2px;
        background: var(--activeButtonBg) 50% 50% no-repeat;
      }

      .pdf-label {
        border: 1px solid;
        padding: 2px 5px;
        border-radius: 20px;
        display: inline-block;
        margin-left: 5px;
        font-size: 0.9rem;
      }

      .pdf-label .sr-only {
        position: absolute;
        clip: rect(1px, 1px, 1px, 1px);
        padding: 0;
        border: 0;
        height: 1px;
        width: 1px;
        overflow: hidden;
      }
    `}};Ze([wt({type:String})],gi.prototype,"baseHost",void 0);Ze([wt({type:String})],gi.prototype,"sortOrderBy",void 0);Ze([wt({type:String})],gi.prototype,"subPrefix",void 0);Ze([wt({type:Array})],gi.prototype,"fileList",void 0);Ze([wt({type:Boolean,reflect:!0})],gi.prototype,"addSortToUrl",void 0);gi=Ze([Wr("iaux-in-viewable-files-panel")],gi);class xa{constructor(t){this.title=t?.title,this.subtitle=t?.subtitle,this.headline=t?.headline,this.message=t?.message,this.headerColor=t?.headerColor??"#55A183",this.bodyColor=t?.bodyColor??"#fbfbfd",this.showProcessingIndicator=t?.showProcessingIndicator??!1,this.processingImageMode=t?.processingImageMode??"complete",this.showCloseButton=t?.showCloseButton??!0,this.showLeftNavButton=t?.showLeftNavButton??!1,this.leftNavButtonText=t?.leftNavButtonText??"",this.showHeaderLogo=t?.showHeaderLogo??!0,this.closeOnBackdropClick=t?.closeOnBackdropClick??!0}}function*Sa(r=document.activeElement){r!=null&&(yield r,"shadowRoot"in r&&r.shadowRoot&&r.shadowRoot.mode!=="closed"&&(yield*Sa(r.shadowRoot.activeElement)))}function Nc(){return[...Sa()].pop()}const hl=new WeakMap;function zc(r){let t=hl.get(r);return t||(t=window.getComputedStyle(r,null),hl.set(r,t)),t}function Fh(r){if("checkVisibility"in r&&typeof r.checkVisibility=="function")return r.checkVisibility({checkOpacity:!1,checkVisibilityCSS:!0});const t=zc(r);return t.visibility!=="hidden"&&t.display!=="none"}function Uh(r){const t=zc(r),{overflowY:e,overflowX:n}=t;return e==="scroll"||n==="scroll"?!0:e!=="auto"||n!=="auto"?!1:r.scrollHeight>r.clientHeight&&e==="auto"||r.scrollWidth>r.clientWidth&&n==="auto"}function Hh(r){const t=r.tagName.toLowerCase(),e=Number(r.getAttribute("tabindex"));return r.hasAttribute("tabindex")&&(isNaN(e)||e<=-1)||r.hasAttribute("disabled")||r.closest("[inert]")||t==="input"&&r.getAttribute("type")==="radio"&&!r.hasAttribute("checked")||!Fh(r)?!1:(t==="audio"||t==="video")&&r.hasAttribute("controls")||r.hasAttribute("tabindex")||r.hasAttribute("contenteditable")&&r.getAttribute("contenteditable")!=="false"||["button","input","select","textarea","a","audio","video","summary","iframe"].includes(t)?!0:Uh(r)}function qh(r,t){return r.getRootNode({composed:!0})?.host!==t}function fl(r){const t=new WeakMap,e=[];function n(i){if(i instanceof Element){if(i.hasAttribute("inert")||i.closest("[inert]")||t.has(i))return;t.set(i,!0),!e.includes(i)&&Hh(i)&&e.push(i),i instanceof HTMLSlotElement&&qh(i,r)&&i.assignedElements({flatten:!0}).forEach(l=>{n(l)}),i.shadowRoot!==null&&i.shadowRoot.mode==="open"&&n(i.shadowRoot)}for(const l of Array.from(i.children))n(l)}return n(r),e.sort((i,l)=>{const u=Number(i.getAttribute("tabindex"))||0;return(Number(l.getAttribute("tabindex"))||0)-u})}let bo=[];class Wh{constructor(t){this.isExternalActivated=!1,this.tabDirection="forward",this.currentFocus=null,this.previousFocus=null,this.handleFocusIn=()=>{this.isActive()&&this.checkFocus()},this.handleKeyDown=e=>{if(e.key!=="Tab"||this.isExternalActivated||!this.isActive())return;const n=Nc();if(this.previousFocus=n,this.previousFocus&&this.possiblyHasTabbableChildren(this.previousFocus))return;e.shiftKey?this.tabDirection="backward":this.tabDirection="forward";const i=fl(this.element);let l=i.findIndex(h=>h===n);this.previousFocus=this.currentFocus;const u=this.tabDirection==="forward"?1:-1;for(;;){l+u>=i.length?l=0:l+u<0?l=i.length-1:l+=u,this.previousFocus=this.currentFocus;const h=i[l];if(this.tabDirection==="backward"&&this.previousFocus&&this.possiblyHasTabbableChildren(this.previousFocus)||h&&this.possiblyHasTabbableChildren(h))return;e.preventDefault(),this.currentFocus=h,this.currentFocus?.focus({preventScroll:!1});const v=[...Sa()];if(v.includes(this.currentFocus)||!v.includes(this.previousFocus))break}setTimeout(()=>this.checkFocus())},this.handleKeyUp=()=>{this.tabDirection="forward"},this.element=t,this.elementsWithTabbableControls=["iframe"]}activate(){bo.push(this.element),document.addEventListener("focusin",this.handleFocusIn),document.addEventListener("keydown",this.handleKeyDown),document.addEventListener("keyup",this.handleKeyUp)}deactivate(){bo=bo.filter(t=>t!==this.element),this.currentFocus=null,document.removeEventListener("focusin",this.handleFocusIn),document.removeEventListener("keydown",this.handleKeyDown),document.removeEventListener("keyup",this.handleKeyUp)}isActive(){return bo[bo.length-1]===this.element}activateExternal(){this.isExternalActivated=!0}deactivateExternal(){this.isExternalActivated=!1}checkFocus(){if(this.isActive()&&!this.isExternalActivated){const t=fl(this.element);if(!this.element.matches(":focus-within")){const e=t[0],n=t[t.length-1],i=this.tabDirection==="forward"?e:n;typeof i?.focus=="function"&&(this.currentFocus=i,i.focus({preventScroll:!1}))}}}possiblyHasTabbableChildren(t){return this.elementsWithTabbableControls.includes(t.tagName.toLowerCase())||t.hasAttribute("controls")}}var pl;(function(r){r.processing="processing",r.complete="complete"})(pl||(pl={}));let ua=class extends on{constructor(){super(...arguments),this.mode="processing"}render(){return Tt`
      <div class="${this.mode}">
        <svg
          viewBox="0 0 120 120"
          preserveAspectRatio="none"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink"
          aria-labelledby="indicatorTitle indicatorDescription"
        >
          <title id="indicatorTitle">Activity Indicator</title>
          <desc id="indicatorDescription">
            A rotating activity indicator with three dots in the middle.
          </desc>
          <g
            id="icons/check-ring---squared"
            stroke="none"
            stroke-width="1"
            fill="none"
            fill-rule="evenodd"
          >
            <path
              id="completed-ring"
              class="loaded-indicator"
              d="M60,10 C70.5816709,10 80.3955961,13.2871104 88.4763646,18.8959201 L78.3502633,29.0214223 C72.9767592,25.8315427 66.7022695,24 60,24 C40.117749,24 24,40.117749 24,60 C24,79.882251 40.117749,96 60,96 C79.882251,96 96,79.882251 96,60 L95.995,59.46 L108.327675,47.128668 C109.350926,50.9806166 109.925886,55.015198 109.993301,59.1731586 L110,60 C110,87.6142375 87.6142375,110 60,110 C32.3857625,110 10,87.6142375 10,60 C10,32.3857625 32.3857625,10 60,10 Z"
            ></path>
            <polygon
              id="check"
              class="loaded-indicator"
              transform="translate(75.000000, 41.500000) rotate(44.000000) translate(-75.000000, -41.500000) "
              points="96 85 54 85 54 65 76 64.999 76 -2 96 -2"
            ></polygon>
            <path
              id="activity-ring"
              class="activity-indicator"
              d="M60,10 C69.8019971,10 78.9452178,12.8205573 86.6623125,17.6943223 L76.4086287,27.9484118 C71.4880919,25.4243078 65.9103784,24 60,24 C40.117749,24 24,40.117749 24,60 C24,79.882251 40.117749,96 60,96 C79.882251,96 96,79.882251 96,60 C96,53.3014663 94.1704984,47.0302355 90.9839104,41.6587228 L101.110332,31.5326452 C106.715332,39.6116982 110,49.4222615 110,60 C110,87.6142375 87.6142375,110 60,110 C32.3857625,110 10,87.6142375 10,60 C10,32.3857625 32.3857625,10 60,10 Z"
            ></path>
            <g
              id="activity-dots"
              class="activity-indicator"
              transform="translate(40.000000, 55.000000)"
            >
              <circle id="left-dot" cx="5" cy="5" r="5"></circle>
              <circle id="middle-dot" cx="20" cy="5" r="5"></circle>
              <circle id="right-dot" cx="35" cy="5" r="5"></circle>
            </g>
          </g>
        </svg>
      </div>
    `}static get styles(){const t=bt`var(--activityIndicatorCheckmarkColor, #31A481)`,e=bt`var(--activityIndicatorCompletedRingColor, #31A481)`,n=bt`var(--activityIndicatorLoadingRingColor, #333333)`,i=bt`var(--activityIndicatorLoadingDotColor, #333333)`;return bt`
      #completed-ring {
        fill: ${e};
      }

      #check {
        fill: ${t};
      }

      #activity-ring {
        fill: ${n};
      }

      #activity-dots {
        fill: ${i};
      }

      .activity-indicator {
        opacity: 0;
        transition: opacity 0.25s ease-out;
      }

      .processing .activity-indicator {
        opacity: 1;
      }

      .loaded-indicator {
        opacity: 1;
        transition: opacity 0.25s ease-out;
      }

      .processing .loaded-indicator {
        opacity: 0;
      }

      .image {
        border: 1px solid red;
        display: inline-block;
      }

      .processing #activity-ring {
        animation: rotate 1.3s infinite linear;
        transform-origin: 50px 50px;
        transform-box: fill-box;
      }

      .processing #left-dot {
        opacity: 0;
        animation: dot 1.3s infinite;
        animation-delay: 0.2s;
      }

      .processing #middle-dot {
        opacity: 0;
        animation: dot 1.3s infinite;
        animation-delay: 0.4s;
      }

      .processing #right-dot {
        opacity: 0;
        animation: dot 1.3s infinite;
        animation-delay: 0.6s;
      }

      @keyframes rotate {
        0% {
          transform: rotate(-360deg);
        }
        100% {
          /* This frame is supposed to be inferred, but Safari doesn't rotate it unless we're explicit */
          transform: rotate(0deg);
        }
      }

      @keyframes dot {
        0% {
          opacity: 0;
        }
        25% {
          opacity: 1;
        }
        100% {
          opacity: 0;
        }
      }
    `}};Ze([hn({type:String})],ua.prototype,"mode",void 0);ua=Ze([ya("ia-activity-indicator")],ua);const Vh=Tt`
  <svg
    class="ia-logo"
    viewBox="0 0 27 30"
    xmlns="http://www.w3.org/2000/svg"
    aria-labelledby="logoTitleID logoDescID"
  >
    <title id="logoTitleID">Internet Archive logo</title>
    <desc id="logoDescID">
      A line drawing of the Internet Archive headquarters building façade.
    </desc>
    <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
      <mask id="mask-2" class="fill-color">
        <path
          d="M26.6666667,28.6046512 L26.6666667,30 L0,30 L0.000283687943,28.6046512 L26.6666667,28.6046512 Z M25.6140351,26.5116279 L25.6140351,28.255814 L1.05263158,28.255814 L1.05263158,26.5116279 L25.6140351,26.5116279 Z M3.62469203,7.6744186 L3.91746909,7.82153285 L4.0639977,10.1739544 L4.21052632,13.9963932 L4.21052632,17.6725617 L4.0639977,22.255044 L4.03962296,25.3421929 L3.62469203,25.4651163 L2.16024641,25.4651163 L1.72094074,25.3421929 L1.55031755,22.255044 L1.40350877,17.6970339 L1.40350877,14.0211467 L1.55031755,10.1739544 L1.68423854,7.80887484 L1.98962322,7.6744186 L3.62469203,7.6744186 Z M24.6774869,7.6744186 L24.9706026,7.82153285 L25.1168803,10.1739544 L25.2631579,13.9963932 L25.2631579,17.6725617 L25.1168803,22.255044 L25.0927809,25.3421929 L24.6774869,25.4651163 L23.2130291,25.4651163 L22.7736357,25.3421929 L22.602418,22.255044 L22.4561404,17.6970339 L22.4561404,14.0211467 L22.602418,10.1739544 L22.7369262,7.80887484 L23.0420916,7.6744186 L24.6774869,7.6744186 Z M9.94042303,7.6744186 L10.2332293,7.82153285 L10.3797725,10.1739544 L10.5263158,13.9963932 L10.5263158,17.6725617 L10.3797725,22.255044 L10.3556756,25.3421929 L9.94042303,25.4651163 L8.47583122,25.4651163 L8.0362015,25.3421929 L7.86556129,22.255044 L7.71929825,17.6970339 L7.71929825,14.0211467 L7.86556129,10.1739544 L8.00005604,7.80887484 L8.30491081,7.6744186 L9.94042303,7.6744186 Z M18.0105985,7.6744186 L18.3034047,7.82153285 L18.449948,10.1739544 L18.5964912,13.9963932 L18.5964912,17.6725617 L18.449948,22.255044 L18.425851,25.3421929 L18.0105985,25.4651163 L16.5460067,25.4651163 L16.1066571,25.3421929 L15.9357367,22.255044 L15.7894737,17.6970339 L15.7894737,14.0211467 L15.9357367,10.1739544 L16.0702315,7.80887484 L16.3753664,7.6744186 L18.0105985,7.6744186 Z M25.6140351,4.53488372 L25.6140351,6.97674419 L1.05263158,6.97674419 L1.05263158,4.53488372 L25.6140351,4.53488372 Z M13.0806755,0 L25.9649123,2.93331338 L25.4484139,3.8372093 L0.771925248,3.8372093 L0,3.1041615 L13.0806755,0 Z"
          id="path-1"
        ></path>
      </mask>
      <use class="fill-color" xlink:href="#path-1"></use>
      <g mask="url(#mask-2)" class="fill-color">
        <path
          d="M0,0 L26.6666667,0 L26.6666667,30 L0,30 L0,0 Z"
          id="swatch"
        ></path>
      </g>
    </g>
  </svg>
`,Gh=Tt`
  <svg
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
    fill="#fff"
    title="Left arrow icon"
    alt="Left arrow icon"
  >
    <path
      d="m20.1116715 50.0035012-.1116715-.1085359 43.1159942-46.61088155c2.401537-2.18938917 4.6902018-3.28408375 6.8659943-3.28408375s4.1642651.63837733 5.9654178 1.91513199c1.8011528 1.27675467 3.1520173 2.97248092 4.0525937 5.08717877l-39.4020173 42.99768924 39.4020173 42.9976892c-.9005764 2.1146979-2.2514409 3.8104241-4.0525937 5.0871788-1.8011527 1.2767547-3.7896253 1.915132-5.9654178 1.915132-2.1013449 0-4.3900096-1.0573489-6.8659943-3.1720468l-43.1159942-46.7194174z"
    />
  </svg>
`;let ca=class extends on{constructor(){super(...arguments),this.config=new xa}render(){return Tt`
      <div class="modal-wrapper">
        <div class="modal-container">
          <header style="background-color: ${this.config.headerColor}">
            ${this.config.showLeftNavButton?this.leftNavButtonTemplate:ta}
            ${this.config.showCloseButton?this.closeButtonTemplate:""}
            ${this.config.showHeaderLogo?Tt`<div class="logo-icon">${Vh}</div>`:ta}
            ${this.config.title?Tt`<h1 class="title">${this.config.title}</h1>`:""}
            ${this.config.subtitle?Tt`<h2 class="subtitle">${this.config.subtitle}</h2>`:""}
          </header>
          <section
            class="modal-body"
            style="background-color: ${this.config.bodyColor}"
          >
            <div class="content">
              <div
                class="processing-logo ${this.config.showProcessingIndicator?"":"hidden"}"
              >
                <ia-activity-indicator
                  .mode=${this.config.processingImageMode}
                ></ia-activity-indicator>
              </div>
              ${this.config.headline?Tt` <h1 class="headline">${this.config.headline}</h1> `:""}
              ${this.config.message?Tt` <p class="message">${this.config.message}</p> `:""}

              <div class="slot-container">
                <slot> </slot>
              </div>
            </div>
          </section>
        </div>
      </div>
    `}handleCloseButton(t){if(t.preventDefault(),t.type==="keydown"&&t.key!==" "&&t.key!=="Enter")return;const e=new Event("closeButtonPressed");this.dispatchEvent(e)}handleLeftNavButtonPressed(t){if(t.preventDefault(),t.type==="keydown"&&t.key!==" "&&t.key!=="Enter")return;const e=new Event("leftNavButtonPressed");this.dispatchEvent(e)}get closeButtonTemplate(){return Tt`
      <button
        type="button"
        class="close-button"
        @click=${this.handleCloseButton}
        @keydown=${this.handleCloseButton}
      >
        <ia-icon-close></ia-icon-close>
      </button>
    `}get leftNavButtonTemplate(){return Tt`<button
      type="button"
      class="back-button"
      @click=${this.handleLeftNavButtonPressed}
      @keydown=${this.handleLeftNavButtonPressed}
    >
      ${Gh} ${this.config.leftNavButtonText??""}
    </button> `}static get styles(){const t=bt`var(--modalLogoSize, 6.5rem)`,e=bt`var(--processingImageSize, 7.5rem)`,n=bt`var(--modalCornerRadius, 1rem)`,i=bt`var(--modalBorder, 2px solid black)`,l=bt`var(--modalBottomMargin, 2.5rem)`,u=bt`var(--modalTopMargin, 5rem)`,h=bt`var(--modalHeaderBottomPadding, 0.5em)`,v=bt`var(--modalBottomPadding, 2rem)`,b=bt`var(--modalScrollOffset, 5px)`,w=bt`var(--modalTitleFontSize, 1.8rem)`,x=bt`var(--modalSubtitleFontSize, 1.4rem)`,P=bt`var(--modalHeadlineFontSize, 1.6rem)`,O=bt`var(--modalMessageFontSize, 1.4rem)`,I=bt`var(--modalTitleLineHeight, normal)`,R=bt`var(--modalSubtitleLineHeight, normal)`,B=bt`var(--modalHeadlineLineHeight, normal)`,z=bt`var(--modalMessageLineHeight, normal)`;return bt`
      .processing-logo {
        margin: auto;
        width: ${e};
        height: ${e};
      }

      .processing-logo.hidden {
        height: 1rem;
      }

      .processing-logo.hidden ia-activity-indicator {
        display: none;
      }

      .modal-wrapper {
        outline: none;
      }

      .modal-container {
        border-radius: ${n};
        width: 100%;
        margin-top: ${u};
      }

      header {
        position: relative;
        background-color: #36a483;
        color: white;
        border-radius: calc(${n}) calc(${n}) 0 0;
        border: ${i};
        border-bottom: 0;
        text-align: center;
        padding-bottom: ${h};
      }

      .title {
        margin: 0;
        padding: 0;
        font-size: ${w};
        font-weight: bold;
        line-height: ${I};
      }

      .subtitle {
        margin: 0;
        padding: 0;
        font-weight: normal;
        padding-top: 0;
        font-size: ${x};
        line-height: ${R};
      }

      .modal-body {
        background-color: #fbfbfd;
        border-radius: 0 0 calc(${n}) calc(${n});
        border: ${i};
        border-top: 0;
        padding: 0 1rem calc(${v} - ${b}) 1rem;
        color: #333;
        margin-bottom: 2.5rem;
        min-height: 5rem;
      }

      .content {
        overflow-y: auto;
        max-height: calc(100vh - (16.5rem + ${l}));
        min-height: 5rem;
        padding: 0 0 calc(${b}) 0;
      }

      .headline {
        font-size: ${P};
        font-weight: bold;
        text-align: center;
        line-height: ${B};
        margin: 0;
        padding: 0;
      }

      .message {
        margin: 1rem 0 0 0;
        text-align: center;
        font-size: ${O};
        line-height: ${z};
      }

      .logo-icon {
        border-radius: 100%;
        border: 3px solid #fff;
        box-shadow:
          0 0 0 1px rgba(0, 0, 0, 0.18),
          0 2px 2px 0 rgba(0, 0, 0, 0.08);
        width: ${t};
        height: ${t};
        margin: -2.9rem auto 0.5rem auto;
        background-color: black;
        display: flex;
        justify-content: center;
        align-items: center;
      }

      .logo-icon svg {
        width: calc(${t} * 0.65);
        height: calc(${t} * 0.65);
      }

      .logo-icon svg .fill-color {
        fill: white;
      }

      .logo-icon svg .stroke-color {
        stroke: red;
      }

      .close-button {
        position: absolute;
        right: 1.2rem;
        top: 1.2rem;
        width: 2rem;
        height: 2rem;
        border-radius: 100%;
        border: 0;
        padding: 0;
        cursor: pointer;
        background-color: white;
        box-shadow:
          0 0 0 1px rgba(0, 0, 0, 0.18),
          0 4px 4px 0 rgba(0, 0, 0, 0.08);
      }

      .back-button {
        position: absolute;
        left: 1.2rem;
        top: 1.2rem;
        height: 2rem;
        background-color: transparent;
        outline: none;
        border: none;
        padding: 0;
        cursor: pointer;
        color: white;
        font-family: inherit;
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 0.5rem;
      }

      .back-button svg {
        height: 1.5rem;
      }

      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        border: 0;
      }

      slot::slotted(.sr-only) {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        border: 0;
      }
    `}};Ze([hn({type:Object})],ca.prototype,"config",void 0);ca=Ze([ya("modal-template")],ca);var Hr;(function(r){r.Open="open",r.Closed="closed"})(Hr||(Hr={}));class Xh{constructor(t){this.windowResizeThrottler=Id(100,this.updateModalContainerHeight,{noLeading:!1,noTrailing:!1}).bind(this),this.modalManager=t}handleModeChange(t){switch(t){case Hr.Open:this.startResizeListener(),this.stopDocumentScroll();break;case Hr.Closed:this.stopResizeListener(),this.resumeDocumentScroll();break}}updateModalContainerHeight(){this.modalManager.style.setProperty("--containerHeight",`${window.innerHeight}px`)}stopDocumentScroll(){document.body.classList.add("modal-manager-open")}resumeDocumentScroll(){document.body.classList.remove("modal-manager-open")}startResizeListener(){window.addEventListener("resize",this.windowResizeThrottler)}stopResizeListener(){window.removeEventListener("resize",this.windowResizeThrottler)}}let zi=class extends on{constructor(){super(...arguments),this.mode=Hr.Closed,this.hostBridge=new Xh(this),this.modal=new Wh(this),this.closeOnBackdropClick=!0}async firstUpdated(){await new Promise(t=>setTimeout(t,0)),this.closeOnBackdropClick&&this.addEventListener("keydown",t=>{t.key==="Escape"&&this.backdropClicked()})}disconnectedCallback(){super.disconnectedCallback(),this.modal.deactivate()}render(){return Tt`
      <div class="container">
        <div class="backdrop" @click=${this.backdropClicked}></div>
        <modal-template
          @closeButtonPressed=${this.closeButtonPressed}
          @leftNavButtonPressed=${this.callUserPressedLeftNavButtonCallback}
          tabindex="-1"
        >
          ${this.customModalContent}
        </modal-template>
      </div>
    `}getMode(){return this.mode}closeModal(){this.mode=Hr.Closed,this.customModalContent=void 0,this.modalTemplate&&(this.modalTemplate.config=new xa),this.modal.deactivate(),this.triggeringElement?.focus?.(),this.triggeringElement=void 0}callUserClosedModalCallback(){const t=this.userClosedModalCallback;this.userClosedModalCallback=void 0,t&&t()}callUserPressedLeftNavButtonCallback(){const t=this.userPressedLeftNavButtonCallback;this.userPressedLeftNavButtonCallback=void 0,t&&t()}async showModal(t){this.mode===Hr.Closed&&this.captureFocusedElement(),this.closeOnBackdropClick=t.config.closeOnBackdropClick,this.userClosedModalCallback=t.userClosedModalCallback,this.userPressedLeftNavButtonCallback=t.userPressedLeftNavButtonCallback,this.customModalContent=t.customModalContent,this.mode=Hr.Open,this.modalTemplate&&(this.modalTemplate.config=t.config,await this.modalTemplate.updateComplete,this.modalTemplate.focus()),this.modal.activate()}captureFocusedElement(){this.triggeringElement=Nc()}updated(t){t.has("mode")&&this.handleModeChange()}backdropClicked(){this.closeOnBackdropClick&&(this.closeModal(),this.callUserClosedModalCallback())}handleModeChange(){this.hostBridge.handleModeChange(this.mode),this.emitModeChangeEvent()}emitModeChangeEvent(){const t=new CustomEvent("modeChanged",{detail:{mode:this.mode}});this.dispatchEvent(t)}closeButtonPressed(){this.closeModal(),this.callUserClosedModalCallback()}static get styles(){const t=bt`var(--modalBackdropColor, rgba(10, 10, 10, 0.9))`,e=bt`var(--modalBackdropZindex, 1000)`,n=bt`var(--modalWidth, 32rem)`,i=bt`var(--modalMaxWidth, 95%)`,l=bt`var(--modalZindex, 2000)`;return bt`
      .container {
        width: 100%;
        height: 100%;
      }

      .backdrop {
        position: fixed;
        top: 0;
        left: 0;
        background-color: ${t};
        width: 100%;
        height: 100%;
        z-index: ${e};
      }

      modal-template {
        outline: 0;
        position: fixed;
        top: 0;
        left: 50%;
        transform: translate(-50%, 0);
        z-index: ${l};
        width: ${n};
        max-width: ${i};
      }
    `}};Ze([hn({type:String,reflect:!0})],zi.prototype,"mode",void 0);Ze([hn({type:Object})],zi.prototype,"customModalContent",void 0);Ze([hn({type:Object})],zi.prototype,"hostBridge",void 0);Ze([ga("modal-template")],zi.prototype,"modalTemplate",void 0);zi=Ze([ya("modal-manager")],zi);const Zh=Tt`
<svg
  class="ia-logo"
  viewBox="0 0 27 30"
  xmlns="http://www.w3.org/2000/svg"
>
  <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
    <mask id="mask-2" class="fill-color">
      <path d="M26.6666667,28.6046512 L26.6666667,30 L0,30 L0.000283687943,28.6046512 L26.6666667,28.6046512 Z M25.6140351,26.5116279 L25.6140351,28.255814 L1.05263158,28.255814 L1.05263158,26.5116279 L25.6140351,26.5116279 Z M3.62469203,7.6744186 L3.91746909,7.82153285 L4.0639977,10.1739544 L4.21052632,13.9963932 L4.21052632,17.6725617 L4.0639977,22.255044 L4.03962296,25.3421929 L3.62469203,25.4651163 L2.16024641,25.4651163 L1.72094074,25.3421929 L1.55031755,22.255044 L1.40350877,17.6970339 L1.40350877,14.0211467 L1.55031755,10.1739544 L1.68423854,7.80887484 L1.98962322,7.6744186 L3.62469203,7.6744186 Z M24.6774869,7.6744186 L24.9706026,7.82153285 L25.1168803,10.1739544 L25.2631579,13.9963932 L25.2631579,17.6725617 L25.1168803,22.255044 L25.0927809,25.3421929 L24.6774869,25.4651163 L23.2130291,25.4651163 L22.7736357,25.3421929 L22.602418,22.255044 L22.4561404,17.6970339 L22.4561404,14.0211467 L22.602418,10.1739544 L22.7369262,7.80887484 L23.0420916,7.6744186 L24.6774869,7.6744186 Z M9.94042303,7.6744186 L10.2332293,7.82153285 L10.3797725,10.1739544 L10.5263158,13.9963932 L10.5263158,17.6725617 L10.3797725,22.255044 L10.3556756,25.3421929 L9.94042303,25.4651163 L8.47583122,25.4651163 L8.0362015,25.3421929 L7.86556129,22.255044 L7.71929825,17.6970339 L7.71929825,14.0211467 L7.86556129,10.1739544 L8.00005604,7.80887484 L8.30491081,7.6744186 L9.94042303,7.6744186 Z M18.0105985,7.6744186 L18.3034047,7.82153285 L18.449948,10.1739544 L18.5964912,13.9963932 L18.5964912,17.6725617 L18.449948,22.255044 L18.425851,25.3421929 L18.0105985,25.4651163 L16.5460067,25.4651163 L16.1066571,25.3421929 L15.9357367,22.255044 L15.7894737,17.6970339 L15.7894737,14.0211467 L15.9357367,10.1739544 L16.0702315,7.80887484 L16.3753664,7.6744186 L18.0105985,7.6744186 Z M25.6140351,4.53488372 L25.6140351,6.97674419 L1.05263158,6.97674419 L1.05263158,4.53488372 L25.6140351,4.53488372 Z M13.0806755,0 L25.9649123,2.93331338 L25.4484139,3.8372093 L0.771925248,3.8372093 L0,3.1041615 L13.0806755,0 Z" id="path-1"></path>
    </mask>
    <use class="fill-color" xlink:href="#path-1"></use>
    <g mask="url(#mask-2)" class="fill-color">
      <path d="M0,0 L26.6666667,0 L26.6666667,30 L0,30 L0,0 Z" id="swatch"></path>
    </g>
  </g>
</svg>
`;class Yh extends on{static get styles(){return bt`
      :host {
        width: var(--iconWidth, 'auto');
        height: var(--iconHeight, 'auto');
      }

      .fill-color {
        fill: var(--iconFillColor);
      }

      .stroke-color {
        stroke: var(--iconStrokeColor);
      }
    `}render(){return Zh}}customElements.define("ia-icon-ia-logo",Yh);const Kh=Tt`
<svg
  viewBox="0 0 100 100"
  xmlns="http://www.w3.org/2000/svg"
>
  <path
    class="fill-color"
    fill="none"
    d="m17.0555551 41.3194459c0-12.7430552 10.3541664-23.1027772 23.0847216-23.1027772 12.7166664 0 23.0777773 10.359722 23.0777773 23.1027772 0 12.7361108-10.3611109 23.0986106-23.0777773 23.0986106-12.7305552 0-23.0847216-10.3624998-23.0847216-23.0986106zm-17.24305512 0c0 22.2916661 18.04583292 40.3472213 40.32777672 40.3472213 8.9208332 0 17.145833-2.9319449 23.8194439-7.8527776l24.1513883 24.0777771c1.2125 1.1402778 2.8430555 1.8430556 4.6374999 1.8430556 3.7444443 0 6.7805554-3.0361111 6.7805554-6.7791665 0-2.0652778-.9222222-3.9069444-2.3736111-5.1499999l-23.718055-23.7458328c4.4152777-6.4791665 7.0152776-14.3055552 7.0152776-22.7402772 0-22.2791661-18.0458328-40.34861006-40.312499-40.34861006-22.2819438 0-40.32777672 18.06944396-40.32777672 40.34861006z" />
</svg>
`;class Jh extends on{static get styles(){return bt`
      :host {
        width: var(--iconWidth, 'auto');
        height: var(--iconHeight, 'auto');
      }

      .fill-color {
        fill: var(--iconFillColor);
      }

      .stroke-color {
        stroke: var(--iconStrokeColor);
      }
    `}render(){return Kh}}customElements.define("ia-icon-search",Jh);const Qh=Tt`
<svg
  viewBox="0 0 100 100"
  xmlns="http://www.w3.org/2000/svg"
>
  <g class="fill-color">

    <path d="m50 80 33.3333333-43.3333333h-20v-36.6666667h-26.6666666v36.6666667h-20zm50 20v-13.3333333h-100v13.3333333z"/>
  </g>
</svg>
`;class ef extends on{static get styles(){return bt`
      :host {
        width: var(--iconWidth, 'auto');
        height: var(--iconHeight, 'auto');
      }

      .fill-color {
        fill: var(--iconFillColor);
      }

      .stroke-color {
        stroke: var(--iconStrokeColor);
      }
    `}render(){return Qh}}customElements.define("ia-icon-dl",ef);const tf=Tt`
<svg
  viewBox="0 0 24 24"
  xmlns="http://www.w3.org/2000/svg"
>
  <path class="fill-color" d="m12 0c6.627417 0 12 5.372583 12 12s-5.372583 12-12 12-12-5.372583-12-12 5.372583-12 12-12zm0 2v20l.2664041-.0034797c5.399703-.1412166 9.7335959-4.562751 9.7335959-9.9965203 0-5.5228475-4.4771525-10-10-10z" fill-rule="evenodd" />
</svg>
`;class nf extends on{static get styles(){return bt`
      :host {
        width: var(--iconWidth, 'auto');
        height: var(--iconHeight, 'auto');
      }

      .fill-color {
        fill: var(--iconFillColor);
      }

      .stroke-color {
        stroke: var(--iconStrokeColor);
      }
    `}render(){return tf}}customElements.define("ia-icon-visual-adjustment",nf);const rf=Tt`
<svg
  viewBox="0 0 100 100"
  xmlns="http://www.w3.org/2000/svg"
>
  <g
    class="fill-color"
    fill="none"
    fill-rule="nonzero"
  >
    <path d="m2.3239824 87.3815869 25.8938394-23.8143095c-4.5929593-6.6937643-6.889439-14.1059452-6.889439-22.2365428 0-7.1360431 1.7567382-13.7186647 5.2702146-19.7478649 3.5134763-6.0292002 8.2852035-10.8003118 14.3151815-14.31333499 6.029978-3.51302314 12.6134488-5.26953471 19.7504125-5.26953471s13.7204346 1.75651157 19.7504126 5.26953471c6.029978 3.51302319 10.8017051 8.28413479 14.3151815 14.31333499 3.5134763 6.0292002 5.2702145 12.6118218 5.2702145 19.7478649s-1.7567382 13.7324143-5.2702145 19.7891137c-3.5134764 6.0566994-8.2852035 10.8415607-14.3151815 14.3545838-6.029978 3.5130232-12.6134489 5.2695347-19.7504126 5.2695347-8.5762743 0-16.3217363-2.5723212-23.2363861-7.7169637l-26.3063807 24.2302349c-1.27200216 1.1618413-2.76631826 1.742762-4.48294825 1.742762-1.826641 0-3.38971397-.6496687-4.68921892-1.949006s-1.94925743-2.8622087-1.94925743-4.688614c0-1.9364022.7746608-3.5955208 2.3239824-4.9773557zm58.3436469-19.9162976c7.1919692 0 13.3331041-2.5585716 18.4234048-7.6757149s7.635451-11.2712357 7.635451-18.4622772-2.5451503-13.3313843-7.635451-18.4210284-11.2314356-7.6344661-18.4234048-7.6344661-13.3331042 2.544822-18.4234049 7.6344661-7.635451 11.2299869-7.635451 18.4210284 2.5451503 13.3451339 7.635451 18.4622772 11.2314357 7.6757149 18.4234049 7.6757149zm-14.9374313-21.3256316h31.2878163v-9.5422233h-31.2878163z"/>
  </g>
</svg>
`;class of extends on{static get styles(){return bt`
      :host {
        width: var(--iconWidth, 'auto');
        height: var(--iconHeight, 'auto');
      }

      .fill-color {
        fill: var(--iconFillColor);
      }

      .stroke-color {
        stroke: var(--iconStrokeColor);
      }
    `}render(){return rf}}customElements.define("ia-icon-magnify-minus",of);const sf=Tt`
<svg
  viewBox="0 0 100 100"
  xmlns="http://www.w3.org/2000/svg"
>
  <g
    class="fill-color"
    fill="none"
    fill-rule="nonzero"
  >
    <path d="m2.40305276 87.4017263 25.81133064-23.7730295c-4.5356618-6.5723551-6.8034928-14.000283-6.8034928-22.2837838 0-7.1236734 1.7429868-13.6948847 5.2289603-19.7136338 3.4859736-6.0187491 8.2577006-10.7953163 14.3151813-14.32970144 6.0574806-3.53438517 12.6547027-5.30157776 19.7916662-5.30157776 10.8429591 0 20.0964884 3.85236545 27.760588 11.5570964 7.6640996 7.7047309 11.4950036 16.9684802 11.4927136 27.791248 0 10.8799585-3.8309059 20.1574336-11.4927136 27.8324254-7.6618077 7.6749917-16.915337 11.5124876-27.760588 11.5124876-8.6312796 0-16.431747-2.5678624-23.4014021-7.7035871l-26.1413636 24.188234c-1.21699671 1.2147305-2.73881553 1.8220957-4.56545649 1.8220957s-3.3897139-.6485425-4.68921882-1.9456276c-1.29950493-1.297085-1.94925739-2.8572473-1.94925739-4.6804867 0-1.8781426.80216353-3.5343852 2.4064906-4.9687279zm58.34020784-19.878343c7.1369635 0 13.264347-2.5678623 18.3821503-7.7035871 5.1178034-5.1357247 7.676705-11.2928753 7.676705-18.4714518s-2.5589016-13.3082755-7.676705-18.3890972c-5.1178033-5.0808217-11.2451868-7.6212325-18.3821503-7.6212325-7.2469746 0-13.4156121 2.5404108-18.5059127 7.6212325s-7.6354509 11.2105207-7.6354509 18.3890972 2.5589016 13.3357271 7.676705 18.4714518c5.1178033 5.1357248 11.2726895 7.7035871 18.4646586 7.7035871zm-13.3594607-21.8685793h10.206958v10.1879511h7.2194718v-10.1879511h10.206958v-7.206028h-10.206958v-10.187951h-7.2194718v10.187951h-10.206958z"/>
  </g>
</svg>
`;class af extends on{static get styles(){return bt`
      :host {
        width: var(--iconWidth, 'auto');
        height: var(--iconHeight, 'auto');
      }

      .fill-color {
        fill: var(--iconFillColor);
      }

      .stroke-color {
        stroke: var(--iconStrokeColor);
      }
    `}render(){return sf}}customElements.define("ia-icon-magnify-plus",af);class lf extends on{static get styles(){return bt`
      :host {
        width: var(--iconWidth, 'auto');
        height: var(--iconHeight, 'auto');
      }

      #hollow,
      #plus,
      #minus {
        display: none;
      }

      .hollow #filled,
      .plus #filled,
      .minus #filled {
        display: none;
      }

      .hollow #hollow,
      .plus #hollow,
      .minus #hollow {
        display: block;
      }

      .plus #plus {
        display: block;
      }

      .minus #minus {
        display: block;
      }

      .fill-color {
        fill: var(--iconFillColor);
      }

      .stroke-color {
        stroke: var(--iconStrokeColor);
      }
    `}static get properties(){return{state:{type:String}}}render(){return Tt`
      <div class=${this.state}>
        <svg
          height="24"
          viewBox="0 0 16 24"
          width="16"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            id="filled"
            d="m1 0h14c.5522847 0 1 .44771525 1 1v23l-8-5.4545455-8 5.4545455v-23c0-.55228475.44771525-1 1-1z"
            class="fill-color"
            fill-rule="evenodd"
          />
          <g class="fill-color" fill-rule="evenodd">
            <path
              id="hollow"
              d="m15 0c.5522847 0 1 .44771525 1 1v23l-8-5.4545455-8 5.4545455v-23c0-.55228475.44771525-1 1-1zm-2 2h-10c-.51283584 0-.93550716.38604019-.99327227.88337887l-.00672773.11662113v18l6-4.3181818 6 4.3181818v-18c0-.51283584-.3860402-.93550716-.8833789-.99327227z"
            />
            <path
              id="plus"
              d="m8.75 6v2.25h2.25v1.5h-2.25v2.25h-1.5v-2.25h-2.25v-1.5h2.25v-2.25z"
              fill-rule="nonzero"
            />
            <path id="minus" d="m11 8.25v1.5h-6v-1.5z" fill-rule="nonzero" />
          </g>
        </svg>
      </div>
    `}}window.customElements.define("icon-bookmark",lf);var Fc={790:(r,t,e)=>{r.exports=(()=>{const n={};return e.d(n,{}),n})()},1669:r=>{r.exports=jQuery},9306:(r,t,e)=>{var n=e(4901),i=e(6823),l=TypeError;r.exports=function(u){if(n(u))return u;throw new l(i(u)+" is not a function")}},5548:(r,t,e)=>{var n=e(3517),i=e(6823),l=TypeError;r.exports=function(u){if(n(u))return u;throw new l(i(u)+" is not a constructor")}},3506:(r,t,e)=>{var n=e(3925),i=String,l=TypeError;r.exports=function(u){if(n(u))return u;throw new l("Can't set "+i(u)+" as a prototype")}},6469:(r,t,e)=>{var n=e(8227),i=e(2360),l=e(4913).f,u=n("unscopables"),h=Array.prototype;h[u]===void 0&&l(h,u,{configurable:!0,value:i(null)}),r.exports=function(v){h[u][v]=!0}},7829:(r,t,e)=>{var n=e(8183).o;r.exports=function(i,l,u){return l+(u&&n(i,l).length||1)}},679:(r,t,e)=>{var n=e(1625),i=TypeError;r.exports=function(l,u){if(n(u,l))return l;throw new i("Incorrect invocation")}},8551:(r,t,e)=>{var n=e(34),i=String,l=TypeError;r.exports=function(u){if(n(u))return u;throw new l(i(u)+" is not an object")}},9617:(r,t,e)=>{var n=e(5397),i=e(5610),l=e(6198),u=function(h){return function(v,b,w){var x=n(v),P=l(x);if(P===0)return!h&&-1;var O,I=i(w,P);if(h&&b!=b){for(;P>I;)if((O=x[I++])!=O)return!0}else for(;P>I;I++)if((h||I in x)&&x[I]===b)return h||I||0;return!h&&-1}};r.exports={m:u(!0),q:u(!1)}},4598:(r,t,e)=>{var n=e(9039);r.exports=function(i,l){var u=[][i];return!!u&&n(function(){u.call(null,l||function(){return 1},1)})}},926:(r,t,e)=>{var n=e(9306),i=e(8981),l=e(7055),u=e(6198),h=TypeError,v="Reduce of empty array with no initial value",b=function(w){return function(x,P,O,I){var R=i(x),B=l(R),z=u(R);if(n(P),z===0&&O<2)throw new h(v);var W=w?z-1:0,K=w?-1:1;if(O<2)for(;;){if(W in B){I=B[W],W+=K;break}if(W+=K,w?W<0:z<=W)throw new h(v)}for(;w?W>=0:z>W;W+=K)W in B&&(I=P(I,B[W],W,R));return I}};r.exports={k:b(!1),right:b(!0)}},7680:(r,t,e)=>{var n=e(9504);r.exports=n([].slice)},4488:(r,t,e)=>{var n=e(7680),i=Math.floor,l=function(u,h){var v=u.length;if(v<8)for(var b,w,x=1;x<v;){for(w=x,b=u[x];w&&h(u[w-1],b)>0;)u[w]=u[--w];w!==x++&&(u[w]=b)}else for(var P=i(v/2),O=l(n(u,0,P),h),I=l(n(u,P),h),R=O.length,B=I.length,z=0,W=0;z<R||W<B;)u[z+W]=z<R&&W<B?h(O[z],I[W])<=0?O[z++]:I[W++]:z<R?O[z++]:I[W++];return u};r.exports=l},7433:(r,t,e)=>{var n=e(4376),i=e(3517),l=e(34),u=e(8227)("species"),h=Array;r.exports=function(v){var b;return n(v)&&(b=v.constructor,(i(b)&&(b===h||n(b.prototype))||l(b)&&(b=b[u])===null)&&(b=void 0)),b===void 0?h:b}},1469:(r,t,e)=>{var n=e(7433);r.exports=function(i,l){return new(n(i))(l===0?0:l)}},4428:(r,t,e)=>{var n=e(8227)("iterator"),i=!1;try{var l=0,u={next:function(){return{done:!!l++}},return:function(){i=!0}};u[n]=function(){return this},Array.from(u,function(){throw 2})}catch{}r.exports=function(h,v){try{if(!v&&!i)return!1}catch{return!1}var b=!1;try{var w={};w[n]=function(){return{next:function(){return{done:b=!0}}}},h(w)}catch{}return b}},2195:(r,t,e)=>{var n=e(9504),i=n({}.toString),l=n("".slice);r.exports=function(u){return l(i(u),8,-1)}},6955:(r,t,e)=>{var n=e(2140),i=e(4901),l=e(2195),u=e(8227)("toStringTag"),h=Object,v=l((function(){return arguments})())==="Arguments";r.exports=n?l:function(b){var w,x,P;return b===void 0?"Undefined":b===null?"Null":typeof(x=(function(O,I){try{return O[I]}catch{}})(w=h(b),u))=="string"?x:v?l(w):(P=l(w))==="Object"&&i(w.callee)?"Arguments":P}},7740:(r,t,e)=>{var n=e(9297),i=e(5031),l=e(7347),u=e(4913);r.exports=function(h,v,b){for(var w=i(v),x=u.f,P=l.f,O=0;O<w.length;O++){var I=w[O];n(h,I)||b&&n(b,I)||x(h,I,P(v,I))}}},2211:(r,t,e)=>{var n=e(9039);r.exports=!n(function(){function i(){}return i.prototype.constructor=null,Object.getPrototypeOf(new i)!==i.prototype})},2529:r=>{r.exports=function(t,e){return{value:t,done:e}}},6699:(r,t,e)=>{var n=e(3724),i=e(4913),l=e(6980);r.exports=n?function(u,h,v){return i.f(u,h,l(1,v))}:function(u,h,v){return u[h]=v,u}},6980:r=>{r.exports=function(t,e){return{enumerable:!(1&t),configurable:!(2&t),writable:!(4&t),value:e}}},4659:(r,t,e)=>{var n=e(3724),i=e(4913),l=e(6980);r.exports=function(u,h,v){n?i.f(u,h,l(0,v)):u[h]=v}},2106:(r,t,e)=>{var n=e(283),i=e(4913);r.exports=function(l,u,h){return h.get&&n(h.get,u,{getter:!0}),h.set&&n(h.set,u,{setter:!0}),i.f(l,u,h)}},6840:(r,t,e)=>{var n=e(4901),i=e(4913),l=e(283),u=e(9433);r.exports=function(h,v,b,w){w||(w={});var x=w.enumerable,P=w.name!==void 0?w.name:v;if(n(b)&&l(b,P,w),w.global)x?h[v]=b:u(v,b);else{try{w.unsafe?h[v]&&(x=!0):delete h[v]}catch{}x?h[v]=b:i.f(h,v,{value:b,enumerable:!1,configurable:!w.nonConfigurable,writable:!w.nonWritable})}return h}},6279:(r,t,e)=>{var n=e(6840);r.exports=function(i,l,u){for(var h in l)n(i,h,l[h],u);return i}},9433:(r,t,e)=>{var n=e(4576),i=Object.defineProperty;r.exports=function(l,u){try{i(n,l,{value:u,configurable:!0,writable:!0})}catch{n[l]=u}return u}},4606:(r,t,e)=>{var n=e(6823),i=TypeError;r.exports=function(l,u){if(!delete l[u])throw new i("Cannot delete property "+n(u)+" of "+n(l))}},3724:(r,t,e)=>{var n=e(9039);r.exports=!n(function(){return Object.defineProperty({},1,{get:function(){return 7}})[1]!==7})},4055:(r,t,e)=>{var n=e(4576),i=e(34),l=n.document,u=i(l)&&i(l.createElement);r.exports=function(h){return u?l.createElement(h):{}}},6837:r=>{var t=TypeError;r.exports=function(e){if(e>9007199254740991)throw new t("Maximum allowed index exceeded");return e}},7400:r=>{r.exports={CSSRuleList:0,CSSStyleDeclaration:0,CSSValueList:0,ClientRectList:0,DOMRectList:0,DOMStringList:0,DOMTokenList:1,DataTransferItemList:0,FileList:0,HTMLAllCollection:0,HTMLCollection:0,HTMLFormElement:0,HTMLSelectElement:0,MediaList:0,MimeTypeArray:0,NamedNodeMap:0,NodeList:1,PaintRequestList:0,Plugin:0,PluginArray:0,SVGLengthList:0,SVGNumberList:0,SVGPathSegList:0,SVGPointList:0,SVGStringList:0,SVGTransformList:0,SourceBufferList:0,StyleSheetList:0,TextTrackCueList:0,TextTrackList:0,TouchList:0}},9296:(r,t,e)=>{var n=e(4055)("span").classList,i=n&&n.constructor&&n.constructor.prototype;r.exports=i===Object.prototype?void 0:i},8727:r=>{r.exports=["constructor","hasOwnProperty","isPrototypeOf","propertyIsEnumerable","toLocaleString","toString","valueOf"]},3709:(r,t,e)=>{var n=e(2839).match(/firefox\/(\d+)/i);r.exports=!!n&&+n[1]},3763:(r,t,e)=>{var n=e(2839);r.exports=/MSIE|Trident/.test(n)},4265:(r,t,e)=>{var n=e(2839);r.exports=/ipad|iphone|ipod/i.test(n)&&typeof Pebble<"u"},9544:(r,t,e)=>{var n=e(2839);r.exports=/ipad|iphone|ipod/i.test(n)&&/applewebkit/i.test(n)},6193:(r,t,e)=>{var n=e(4215);r.exports=n==="NODE"},7860:(r,t,e)=>{var n=e(2839);r.exports=/web0s(?!.*chrome)/i.test(n)},2839:(r,t,e)=>{var n=e(4576).navigator,i=n&&n.userAgent;r.exports=i?String(i):""},9519:(r,t,e)=>{var n,i,l=e(4576),u=e(2839),h=l.process,v=l.Deno,b=h&&h.versions||v&&v.version,w=b&&b.v8;w&&(i=(n=w.split("."))[0]>0&&n[0]<4?1:+(n[0]+n[1])),!i&&u&&(!(n=u.match(/Edge\/(\d+)/))||n[1]>=74)&&(n=u.match(/Chrome\/(\d+)/))&&(i=+n[1]),r.exports=i},3607:(r,t,e)=>{var n=e(2839).match(/AppleWebKit\/(\d+)\./);r.exports=!!n&&+n[1]},4215:(r,t,e)=>{var n=e(4576),i=e(2839),l=e(2195),u=function(h){return i.slice(0,h.length)===h};r.exports=u("Bun/")?"BUN":u("Cloudflare-Workers")?"CLOUDFLARE":u("Deno/")?"DENO":u("Node.js/")?"NODE":n.Bun&&typeof Bun.version=="string"?"BUN":n.Deno&&typeof Deno.version=="object"?"DENO":l(n.process)==="process"?"NODE":n.window&&n.document?"BROWSER":"REST"},6518:(r,t,e)=>{var n=e(4576),i=e(7347).f,l=e(6699),u=e(6840),h=e(9433),v=e(7740),b=e(2796);r.exports=function(w,x){var P,O,I,R,B,z=w.target,W=w.global,K=w.stat;if(P=W?n:K?n[z]||h(z,{}):n[z]&&n[z].prototype)for(O in x){if(R=x[O],I=w.dontCallGetSet?(B=i(P,O))&&B.value:P[O],!b(W?O:z+(K?".":"#")+O,w.forced)&&I!==void 0){if(typeof R==typeof I)continue;v(R,I)}(w.sham||I&&I.sham)&&l(R,"sham",!0),u(P,O,R,w)}}},9039:r=>{r.exports=function(t){try{return!!t()}catch{return!0}}},9228:(r,t,e)=>{e(7495);var n=e(9565),i=e(6840),l=e(7323),u=e(9039),h=e(8227),v=e(6699),b=h("species"),w=RegExp.prototype;r.exports=function(x,P,O,I){var R=h(x),B=!u(function(){var F={};return F[R]=function(){return 7},""[x](F)!==7}),z=B&&!u(function(){var F=!1,$=/a/;if(x==="split"){var N={};N[b]=function(){return $},($={constructor:N,flags:""})[R]=/./[R]}return $.exec=function(){return F=!0,null},$[R](""),!F});if(!B||!z||O){var W=/./[R],K=P(R,""[x],function(F,$,N,V,G){var ce=$.exec;return ce===l||ce===w.exec?B&&!G?{done:!0,value:n(W,$,N,V)}:{done:!0,value:n(F,N,$,V)}:{done:!1}});i(String.prototype,x,K[0]),i(w,R,K[1])}I&&v(w[R],"sham",!0)}},259:(r,t,e)=>{var n=e(4376),i=e(6198),l=e(6837),u=e(6080),h=e(4659),v=function(b,w,x,P,O,I,R,B){for(var z,W,K=O,F=0,$=!!R&&u(R,B);F<P;)F in x&&(z=$?$(x[F],F,w):x[F],I>0&&n(z)?(W=i(z),K=v(b,w,z,W,K,I-1)-1):(l(K+1),h(b,K,z)),K++),F++;return K};r.exports=v},8745:(r,t,e)=>{var n=e(616),i=Function.prototype,l=i.apply,u=i.call;r.exports=typeof Reflect=="object"&&Reflect.apply||(n?u.bind(l):function(){return u.apply(l,arguments)})},6080:(r,t,e)=>{var n=e(7476),i=e(9306),l=e(616),u=n(n.bind);r.exports=function(h,v){return i(h),v===void 0?h:l?u(h,v):function(){return h.apply(v,arguments)}}},616:(r,t,e)=>{var n=e(9039);r.exports=!n(function(){var i=(function(){}).bind();return typeof i!="function"||i.hasOwnProperty("prototype")})},9565:(r,t,e)=>{var n=e(616),i=Function.prototype.call;r.exports=n?i.bind(i):function(){return i.apply(i,arguments)}},350:(r,t,e)=>{var n=e(3724),i=e(9297),l=Function.prototype,u=n&&Object.getOwnPropertyDescriptor,h=i(l,"name"),v=h&&(function(){}).name==="something",b=h&&(!n||n&&u(l,"name").configurable);r.exports={EXISTS:h,PROPER:v,CONFIGURABLE:b}},6706:(r,t,e)=>{var n=e(9504),i=e(9306);r.exports=function(l,u,h){try{return n(i(Object.getOwnPropertyDescriptor(l,u)[h]))}catch{}}},7476:(r,t,e)=>{var n=e(2195),i=e(9504);r.exports=function(l){if(n(l)==="Function")return i(l)}},9504:(r,t,e)=>{var n=e(616),i=Function.prototype,l=i.call,u=n&&i.bind.bind(l,l);r.exports=n?u:function(h){return function(){return l.apply(h,arguments)}}},7751:(r,t,e)=>{var n=e(4576),i=e(4901);r.exports=function(l,u){return arguments.length<2?(h=n[l],i(h)?h:void 0):n[l]&&n[l][u];var h}},8563:(r,t,e)=>{var n=e(9565),i=e(4901),l=e(8551),u=e(6823),h=e(3085),v=TypeError;r.exports=function(b,w){var x=arguments.length<2?h(b):w;if(i(x))return l(n(x,b));throw new v(u(b)+" is not iterable")}},3085:(r,t,e)=>{var n=e(2195),i=e(4117),l=e(5966),u=e(8227)("iterator"),h=Array.prototype;r.exports=function(v){if(!i(v))return l(v,u)||l(v,"@@iterator")||(n(v)==="Arguments"?h[u]:void 0)}},5966:(r,t,e)=>{var n=e(9306),i=e(4117);r.exports=function(l,u){var h=l[u];return i(h)?void 0:n(h)}},2478:(r,t,e)=>{var n=e(9504),i=e(8981),l=Math.floor,u=n("".charAt),h=n("".replace),v=n("".slice),b=/\$([$&'`]|\d{1,2}|<[^>]*>)/g,w=/\$([$&'`]|\d{1,2})/g;r.exports=function(x,P,O,I,R,B){var z=O+x.length,W=I.length,K=w;return R!==void 0&&(R=i(R),K=b),h(B,K,function(F,$){var N;switch(u($,0)){case"$":return"$";case"&":return x;case"`":return v(P,0,O);case"'":return v(P,z);case"<":N=R[v($,1,-1)];break;default:var V=+$;if(V===0)return F;if(V>W){var G=l(V/10);return G===0?F:G<=W?I[G-1]===void 0?u($,1):I[G-1]+u($,1):F}N=I[V-1]}return N===void 0?"":N})}},4576:function(r,t,e){var n=function(i){return i&&i.Math===Math&&i};r.exports=n(typeof globalThis=="object"&&globalThis)||n(typeof window=="object"&&window)||n(typeof self=="object"&&self)||n(typeof e.g=="object"&&e.g)||n(typeof this=="object"&&this)||(function(){return this})()||Function("return this")()},9297:(r,t,e)=>{var n=e(9504),i=e(8981),l=n({}.hasOwnProperty);r.exports=Object.hasOwn||function(u,h){return l(i(u),h)}},421:r=>{r.exports={}},3138:r=>{r.exports=function(t,e){try{arguments.length===1?console.error(t):console.error(t,e)}catch{}}},397:(r,t,e)=>{var n=e(7751);r.exports=n("document","documentElement")},5917:(r,t,e)=>{var n=e(3724),i=e(9039),l=e(4055);r.exports=!n&&!i(function(){return Object.defineProperty(l("div"),"a",{get:function(){return 7}}).a!==7})},7055:(r,t,e)=>{var n=e(9504),i=e(9039),l=e(2195),u=Object,h=n("".split);r.exports=i(function(){return!u("z").propertyIsEnumerable(0)})?function(v){return l(v)==="String"?h(v,""):u(v)}:u},3167:(r,t,e)=>{var n=e(4901),i=e(34),l=e(2967);r.exports=function(u,h,v){var b,w;return l&&n(b=h.constructor)&&b!==v&&i(w=b.prototype)&&w!==v.prototype&&l(u,w),u}},3706:(r,t,e)=>{var n=e(9504),i=e(4901),l=e(7629),u=n(Function.toString);i(l.inspectSource)||(l.inspectSource=function(h){return u(h)}),r.exports=l.inspectSource},1181:(r,t,e)=>{var n,i,l,u=e(8622),h=e(4576),v=e(34),b=e(6699),w=e(9297),x=e(7629),P=e(6119),O=e(421),I="Object already initialized",R=h.TypeError,B=h.WeakMap;if(u||x.state){var z=x.state||(x.state=new B);z.get=z.get,z.has=z.has,z.set=z.set,n=function(K,F){if(z.has(K))throw new R(I);return F.facade=K,z.set(K,F),F},i=function(K){return z.get(K)||{}},l=function(K){return z.has(K)}}else{var W=P("state");O[W]=!0,n=function(K,F){if(w(K,W))throw new R(I);return F.facade=K,b(K,W,F),F},i=function(K){return w(K,W)?K[W]:{}},l=function(K){return w(K,W)}}r.exports={set:n,get:i,has:l,enforce:function(K){return l(K)?i(K):n(K,{})},getterFor:function(K){return function(F){var $;if(!v(F)||($=i(F)).type!==K)throw new R("Incompatible receiver, "+K+" required");return $}}}},4209:(r,t,e)=>{var n=e(8227),i=e(6269),l=n("iterator"),u=Array.prototype;r.exports=function(h){return h!==void 0&&(i.Array===h||u[l]===h)}},4376:(r,t,e)=>{var n=e(2195);r.exports=Array.isArray||function(i){return n(i)==="Array"}},4901:r=>{var t=typeof document=="object"&&document.all;r.exports=t===void 0&&t!==void 0?function(e){return typeof e=="function"||e===t}:function(e){return typeof e=="function"}},3517:(r,t,e)=>{var n=e(9504),i=e(9039),l=e(4901),u=e(6955),h=e(7751),v=e(3706),b=function(){},w=h("Reflect","construct"),x=/^\s*(?:class|function)\b/,P=n(x.exec),O=!x.test(b),I=function(B){if(!l(B))return!1;try{return w(b,[],B),!0}catch{return!1}},R=function(B){if(!l(B))return!1;switch(u(B)){case"AsyncFunction":case"GeneratorFunction":case"AsyncGeneratorFunction":return!1}try{return O||!!P(x,v(B))}catch{return!0}};R.sham=!0,r.exports=!w||i(function(){var B;return I(I.call)||!I(Object)||!I(function(){B=!0})||B})?R:I},2796:(r,t,e)=>{var n=e(9039),i=e(4901),l=/#|\.prototype\./,u=function(x,P){var O=v[h(x)];return O===w||O!==b&&(i(P)?n(P):!!P)},h=u.normalize=function(x){return String(x).replace(l,".").toLowerCase()},v=u.data={},b=u.NATIVE="N",w=u.POLYFILL="P";r.exports=u},4117:r=>{r.exports=function(t){return t==null}},34:(r,t,e)=>{var n=e(4901);r.exports=function(i){return typeof i=="object"?i!==null:n(i)}},3925:(r,t,e)=>{var n=e(34);r.exports=function(i){return n(i)||i===null}},6395:r=>{r.exports=!1},788:(r,t,e)=>{var n=e(34),i=e(2195),l=e(8227)("match");r.exports=function(u){var h;return n(u)&&((h=u[l])!==void 0?!!h:i(u)==="RegExp")}},757:(r,t,e)=>{var n=e(7751),i=e(4901),l=e(1625),u=e(7040),h=Object;r.exports=u?function(v){return typeof v=="symbol"}:function(v){var b=n("Symbol");return i(b)&&l(b.prototype,h(v))}},2652:(r,t,e)=>{var n=e(6080),i=e(9565),l=e(8551),u=e(6823),h=e(4209),v=e(6198),b=e(1625),w=e(8563),x=e(3085),P=e(9539),O=TypeError,I=function(B,z){this.stopped=B,this.result=z},R=I.prototype;r.exports=function(B,z,W){var K,F,$,N,V,G,ce,ge=W&&W.that,p=!(!W||!W.AS_ENTRIES),ne=!(!W||!W.IS_RECORD),de=!(!W||!W.IS_ITERATOR),se=!(!W||!W.INTERRUPTED),ee=n(z,ge),U=function(pe){var Ie=K;return K=void 0,Ie&&P(Ie,"normal"),new I(!0,pe)},Z=function(pe){return p?(l(pe),se?ee(pe[0],pe[1],U):ee(pe[0],pe[1])):se?ee(pe,U):ee(pe)};if(ne)K=B.iterator;else if(de)K=B;else{if(!(F=x(B)))throw new O(u(B)+" is not iterable");if(h(F)){for($=0,N=v(B);N>$;$++)if((V=Z(B[$]))&&b(R,V))return V;return new I(!1)}K=w(B,F)}for(G=ne?B.next:K.next;!(ce=i(G,K)).done;){var L=ce.value;try{V=Z(L)}catch(pe){if(!K)throw pe;P(K,"throw",pe)}if(typeof V=="object"&&V&&b(R,V))return V}return new I(!1)}},9539:(r,t,e)=>{var n=e(9565),i=e(8551),l=e(5966);r.exports=function(u,h,v){var b,w;i(u);try{if(!(b=l(u,"return"))){if(h==="throw")throw v;return v}b=n(b,u)}catch(x){w=!0,b=x}if(h==="throw")throw v;if(w)throw b;return i(b),v}},3994:(r,t,e)=>{var n=e(7657).IteratorPrototype,i=e(2360),l=e(6980),u=e(687),h=e(6269),v=function(){return this};r.exports=function(b,w,x,P){var O=w+" Iterator";return b.prototype=i(n,{next:l(+!P,x)}),u(b,O,!1,!0),h[O]=v,b}},1088:(r,t,e)=>{var n=e(6518),i=e(9565),l=e(6395),u=e(350),h=e(4901),v=e(3994),b=e(2787),w=e(2967),x=e(687),P=e(6699),O=e(6840),I=e(8227),R=e(6269),B=e(7657),z=u.PROPER,W=u.CONFIGURABLE,K=B.IteratorPrototype,F=B.BUGGY_SAFARI_ITERATORS,$=I("iterator"),N="keys",V="values",G="entries",ce=function(){return this};r.exports=function(ge,p,ne,de,se,ee,U){v(ne,p,de);var Z,L,pe,Ie=function(nt){if(nt===se&&Ye)return Ye;if(!F&&nt&&nt in Ve)return Ve[nt];switch(nt){case N:case V:case G:return function(){return new ne(this,nt)}}return function(){return new ne(this)}},je=p+" Iterator",tt=!1,Ve=ge.prototype,ve=Ve[$]||Ve["@@iterator"]||se&&Ve[se],Ye=!F&&ve||Ie(se),kt=p==="Array"&&Ve.entries||ve;if(kt&&(Z=b(kt.call(new ge)))!==Object.prototype&&Z.next&&(l||b(Z)===K||(w?w(Z,K):h(Z[$])||O(Z,$,ce)),x(Z,je,!0,!0),l&&(R[je]=ce)),z&&se===V&&ve&&ve.name!==V&&(!l&&W?P(Ve,"name",V):(tt=!0,Ye=function(){return i(ve,this)})),se)if(L={values:Ie(V),keys:ee?Ye:Ie(N),entries:Ie(G)},U)for(pe in L)(F||tt||!(pe in Ve))&&O(Ve,pe,L[pe]);else n({target:p,proto:!0,forced:F||tt},L);return l&&!U||Ve[$]===Ye||O(Ve,$,Ye,{name:se}),R[p]=Ye,L}},7657:(r,t,e)=>{var n,i,l,u=e(9039),h=e(4901),v=e(34),b=e(2360),w=e(2787),x=e(6840),P=e(8227),O=e(6395),I=P("iterator"),R=!1;[].keys&&("next"in(l=[].keys())?(i=w(w(l)))!==Object.prototype&&(n=i):R=!0),!v(n)||u(function(){var B={};return n[I].call(B)!==B})?n={}:O&&(n=b(n)),h(n[I])||x(n,I,function(){return this}),r.exports={IteratorPrototype:n,BUGGY_SAFARI_ITERATORS:R}},6269:r=>{r.exports=Object.create?Object.create(null):{}},6198:(r,t,e)=>{var n=e(8014);r.exports=function(i){return n(i.length)}},283:(r,t,e)=>{var n=e(9504),i=e(9039),l=e(4901),u=e(9297),h=e(3724),v=e(350).CONFIGURABLE,b=e(3706),w=e(1181),x=w.enforce,P=w.get,O=String,I=Object.defineProperty,R=n("".slice),B=n("".replace),z=n([].join),W=h&&!i(function(){return I(function(){},"length",{value:8}).length!==8}),K=String(String).split("String"),F=r.exports=function($,N,V){R(O(N),0,7)==="Symbol("&&(N="["+B(O(N),/^Symbol\(([^)]*)\).*$/,"$1")+"]"),V&&V.getter&&(N="get "+N),V&&V.setter&&(N="set "+N),(!u($,"name")||v&&$.name!==N)&&(h?I($,"name",{value:N,configurable:!0}):$.name=N),W&&V&&u(V,"arity")&&$.length!==V.arity&&I($,"length",{value:V.arity});try{V&&u(V,"constructor")&&V.constructor?h&&I($,"prototype",{writable:!1}):$.prototype&&($.prototype=void 0)}catch{}var G=x($);return u(G,"source")||(G.source=z(K,typeof N=="string"?N:"")),$};Function.prototype.toString=F(function(){return l(this)&&P(this).source||b(this)},"toString")},741:r=>{var t=Math.ceil,e=Math.floor;r.exports=Math.trunc||function(n){var i=+n;return(i>0?e:t)(i)}},1955:(r,t,e)=>{var n,i,l,u,h,v=e(4576),b=e(3389),w=e(6080),x=e(9225).h,P=e(8265),O=e(9544),I=e(4265),R=e(7860),B=e(6193),z=v.MutationObserver||v.WebKitMutationObserver,W=v.document,K=v.process,F=v.Promise,$=b("queueMicrotask");if(!$){var N=new P,V=function(){var G,ce;for(B&&(G=K.domain)&&G.exit();ce=N.get();)try{ce()}catch(ge){throw N.head&&n(),ge}G&&G.enter()};O||B||R||!z||!W?!I&&F&&F.resolve?((u=F.resolve(void 0)).constructor=F,h=w(u.then,u),n=function(){h(V)}):B?n=function(){K.nextTick(V)}:(x=w(x,v),n=function(){x(V)}):(i=!0,l=W.createTextNode(""),new z(V).observe(l,{characterData:!0}),n=function(){l.data=i=!i}),$=function(G){N.head||n(),N.add(G)}}r.exports=$},6043:(r,t,e)=>{var n=e(9306),i=TypeError,l=function(u){var h,v;this.promise=new u(function(b,w){if(h!==void 0||v!==void 0)throw new i("Bad Promise constructor");h=b,v=w}),this.resolve=n(h),this.reject=n(v)};r.exports.f=function(u){return new l(u)}},2360:(r,t,e)=>{var n,i=e(8551),l=e(6801),u=e(8727),h=e(421),v=e(397),b=e(4055),w=e(6119),x="prototype",P="script",O=w("IE_PROTO"),I=function(){},R=function(W){return"<"+P+">"+W+"</"+P+">"},B=function(W){W.write(R("")),W.close();var K=W.parentWindow.Object;return W=null,K},z=function(){try{n=new ActiveXObject("htmlfile")}catch{}var W,K,F;z=typeof document<"u"?document.domain&&n?B(n):(K=b("iframe"),F="java"+P+":",K.style.display="none",v.appendChild(K),K.src=String(F),(W=K.contentWindow.document).open(),W.write(R("document.F=Object")),W.close(),W.F):B(n);for(var $=u.length;$--;)delete z[x][u[$]];return z()};h[O]=!0,r.exports=Object.create||function(W,K){var F;return W!==null?(I[x]=i(W),F=new I,I[x]=null,F[O]=W):F=z(),K===void 0?F:l.f(F,K)}},6801:(r,t,e)=>{var n=e(3724),i=e(8686),l=e(4913),u=e(8551),h=e(5397),v=e(1072);t.f=n&&!i?Object.defineProperties:function(b,w){u(b);for(var x,P=h(w),O=v(w),I=O.length,R=0;I>R;)l.f(b,x=O[R++],P[x]);return b}},4913:(r,t,e)=>{var n=e(3724),i=e(5917),l=e(8686),u=e(8551),h=e(6969),v=TypeError,b=Object.defineProperty,w=Object.getOwnPropertyDescriptor,x="enumerable",P="configurable",O="writable";t.f=n?l?function(I,R,B){if(u(I),R=h(R),u(B),typeof I=="function"&&R==="prototype"&&"value"in B&&O in B&&!B[O]){var z=w(I,R);z&&z[O]&&(I[R]=B.value,B={configurable:P in B?B[P]:z[P],enumerable:x in B?B[x]:z[x],writable:!1})}return b(I,R,B)}:b:function(I,R,B){if(u(I),R=h(R),u(B),i)try{return b(I,R,B)}catch{}if("get"in B||"set"in B)throw new v("Accessors not supported");return"value"in B&&(I[R]=B.value),I}},7347:(r,t,e)=>{var n=e(3724),i=e(9565),l=e(8773),u=e(6980),h=e(5397),v=e(6969),b=e(9297),w=e(5917),x=Object.getOwnPropertyDescriptor;t.f=n?x:function(P,O){if(P=h(P),O=v(O),w)try{return x(P,O)}catch{}if(b(P,O))return u(!i(l.f,P,O),P[O])}},8480:(r,t,e)=>{var n=e(1828),i=e(8727).concat("length","prototype");t.f=Object.getOwnPropertyNames||function(l){return n(l,i)}},3717:(r,t)=>{t.f=Object.getOwnPropertySymbols},2787:(r,t,e)=>{var n=e(9297),i=e(4901),l=e(8981),u=e(6119),h=e(2211),v=u("IE_PROTO"),b=Object,w=b.prototype;r.exports=h?b.getPrototypeOf:function(x){var P=l(x);if(n(P,v))return P[v];var O=P.constructor;return i(O)&&P instanceof O?O.prototype:P instanceof b?w:null}},1625:(r,t,e)=>{var n=e(9504);r.exports=n({}.isPrototypeOf)},1828:(r,t,e)=>{var n=e(9504),i=e(9297),l=e(5397),u=e(9617).q,h=e(421),v=n([].push);r.exports=function(b,w){var x,P=l(b),O=0,I=[];for(x in P)!i(h,x)&&i(P,x)&&v(I,x);for(;w.length>O;)i(P,x=w[O++])&&(~u(I,x)||v(I,x));return I}},1072:(r,t,e)=>{var n=e(1828),i=e(8727);r.exports=Object.keys||function(l){return n(l,i)}},8773:(r,t)=>{var e={}.propertyIsEnumerable,n=Object.getOwnPropertyDescriptor,i=n&&!e.call({1:2},1);t.f=i?function(l){var u=n(this,l);return!!u&&u.enumerable}:e},2967:(r,t,e)=>{var n=e(6706),i=e(34),l=e(7750),u=e(3506);r.exports=Object.setPrototypeOf||("__proto__"in{}?(function(){var h,v=!1,b={};try{(h=n(Object.prototype,"__proto__","set"))(b,[]),v=b instanceof Array}catch{}return function(w,x){return l(w),u(x),i(w)&&(v?h(w,x):w.__proto__=x),w}})():void 0)},4270:(r,t,e)=>{var n=e(9565),i=e(4901),l=e(34),u=TypeError;r.exports=function(h,v){var b,w;if(v==="string"&&i(b=h.toString)&&!l(w=n(b,h))||i(b=h.valueOf)&&!l(w=n(b,h))||v!=="string"&&i(b=h.toString)&&!l(w=n(b,h)))return w;throw new u("Can't convert object to primitive value")}},5031:(r,t,e)=>{var n=e(7751),i=e(9504),l=e(8480),u=e(3717),h=e(8551),v=i([].concat);r.exports=n("Reflect","ownKeys")||function(b){var w=l.f(h(b)),x=u.f;return x?v(w,x(b)):w}},9167:(r,t,e)=>{var n=e(4576);r.exports=n},1103:r=>{r.exports=function(t){try{return{error:!1,value:t()}}catch(e){return{error:!0,value:e}}}},916:(r,t,e)=>{var n=e(4576),i=e(550),l=e(4901),u=e(2796),h=e(3706),v=e(8227),b=e(4215),w=e(6395),x=e(9519),P=i&&i.prototype,O=v("species"),I=!1,R=l(n.PromiseRejectionEvent),B=u("Promise",function(){var z=h(i),W=z!==String(i);if(!W&&x===66||w&&(!P.catch||!P.finally))return!0;if(!x||x<51||!/native code/.test(z)){var K=new i(function($){$(1)}),F=function($){$(function(){},function(){})};if((K.constructor={})[O]=F,!(I=K.then(function(){})instanceof F))return!0}return!(W||b!=="BROWSER"&&b!=="DENO"||R)});r.exports={CONSTRUCTOR:B,REJECTION_EVENT:R,SUBCLASSING:I}},550:(r,t,e)=>{var n=e(4576);r.exports=n.Promise},3438:(r,t,e)=>{var n=e(8551),i=e(34),l=e(6043);r.exports=function(u,h){if(n(u),i(h)&&h.constructor===u)return h;var v=l.f(u);return(0,v.resolve)(h),v.promise}},537:(r,t,e)=>{var n=e(550),i=e(4428),l=e(916).CONSTRUCTOR;r.exports=l||!i(function(u){n.all(u).then(void 0,function(){})})},1056:(r,t,e)=>{var n=e(4913).f;r.exports=function(i,l,u){u in i||n(i,u,{configurable:!0,get:function(){return l[u]},set:function(h){l[u]=h}})}},8265:r=>{var t=function(){this.head=null,this.tail=null};t.prototype={add:function(e){var n={item:e,next:null},i=this.tail;i?i.next=n:this.head=n,this.tail=n},get:function(){var e=this.head;if(e)return(this.head=e.next)===null&&(this.tail=null),e.item}},r.exports=t},6682:(r,t,e)=>{var n=e(9565),i=e(8551),l=e(4901),u=e(2195),h=e(7323),v=TypeError;r.exports=function(b,w){var x=b.exec;if(l(x)){var P=n(x,b,w);return P!==null&&i(P),P}if(u(b)==="RegExp")return n(h,b,w);throw new v("RegExp#exec called on incompatible receiver")}},7323:(r,t,e)=>{var n,i,l=e(9565),u=e(9504),h=e(655),v=e(7979),b=e(8429),w=e(5745),x=e(2360),P=e(1181).get,O=e(3635),I=e(8814),R=w("native-string-replace",String.prototype.replace),B=RegExp.prototype.exec,z=B,W=u("".charAt),K=u("".indexOf),F=u("".replace),$=u("".slice),N=(i=/b*/g,l(B,n=/a/,"a"),l(B,i,"a"),n.lastIndex!==0||i.lastIndex!==0),V=b.BROKEN_CARET,G=/()??/.exec("")[1]!==void 0,ce=function(ge,p){for(var ne=ge.groups=x(null),de=0;de<p.length;de++){var se=p[de];ne[se[0]]=ge[se[1]]}};(N||G||V||O||I)&&(z=function(ge){var p,ne,de,se=this,ee=P(se),U=h(ge),Z=ee.raw;if(Z)return Z.lastIndex=se.lastIndex,p=l(z,Z,U),se.lastIndex=Z.lastIndex,p&&ee.groups&&ce(p,ee.groups),p;var L=ee.groups,pe=V&&se.sticky,Ie=l(v,se),je=se.source,tt=0,Ve=U;if(pe){Ie=F(Ie,"y",""),K(Ie,"g")===-1&&(Ie+="g"),Ve=$(U,se.lastIndex);var ve=se.lastIndex>0&&W(U,se.lastIndex-1);se.lastIndex>0&&(!se.multiline||se.multiline&&ve!==`
`&&ve!=="\r"&&ve!=="\u2028"&&ve!=="\u2029")&&(je="(?: (?:"+je+"))",Ve=" "+Ve,tt++),ne=new RegExp("^(?:"+je+")",Ie)}G&&(ne=new RegExp("^"+je+"$(?!\\s)",Ie)),N&&(de=se.lastIndex);var Ye=l(B,pe?ne:se,Ve);return pe?Ye?(Ye.input=U,Ye[0]=$(Ye[0],tt),Ye.index=se.lastIndex,se.lastIndex+=Ye[0].length):se.lastIndex=0:N&&Ye&&(se.lastIndex=se.global?Ye.index+Ye[0].length:de),G&&Ye&&Ye.length>1&&l(R,Ye[0],ne,function(){for(var kt=1;kt<arguments.length-2;kt++)arguments[kt]===void 0&&(Ye[kt]=void 0)}),Ye&&L&&ce(Ye,L),Ye}),r.exports=z},5213:(r,t,e)=>{var n=e(4576),i=e(9039),l=n.RegExp,u=!i(function(){var h=!0;try{l(".","d")}catch{h=!1}var v={},b="",w=h?"dgimsy":"gimsy",x=function(I,R){Object.defineProperty(v,I,{get:function(){return b+=R,!0}})},P={dotAll:"s",global:"g",ignoreCase:"i",multiline:"m",sticky:"y"};for(var O in h&&(P.hasIndices="d"),P)x(O,P[O]);return Object.getOwnPropertyDescriptor(l.prototype,"flags").get.call(v)!==w||b!==w});r.exports={correct:u}},7979:(r,t,e)=>{var n=e(8551);r.exports=function(){var i=n(this),l="";return i.hasIndices&&(l+="d"),i.global&&(l+="g"),i.ignoreCase&&(l+="i"),i.multiline&&(l+="m"),i.dotAll&&(l+="s"),i.unicode&&(l+="u"),i.unicodeSets&&(l+="v"),i.sticky&&(l+="y"),l}},1034:(r,t,e)=>{var n=e(9565),i=e(9297),l=e(1625),u=e(5213),h=e(7979),v=RegExp.prototype;r.exports=u.correct?function(b){return b.flags}:function(b){return u.correct||!l(v,b)||i(b,"flags")?b.flags:n(h,b)}},8429:(r,t,e)=>{var n=e(9039),i=e(4576).RegExp,l=n(function(){var v=i("a","y");return v.lastIndex=2,v.exec("abcd")!==null}),u=l||n(function(){return!i("a","y").sticky}),h=l||n(function(){var v=i("^r","gy");return v.lastIndex=2,v.exec("str")!==null});r.exports={BROKEN_CARET:h,MISSED_STICKY:u,UNSUPPORTED_Y:l}},3635:(r,t,e)=>{var n=e(9039),i=e(4576).RegExp;r.exports=n(function(){var l=i(".","s");return!(l.dotAll&&l.test(`
`)&&l.flags==="s")})},8814:(r,t,e)=>{var n=e(9039),i=e(4576).RegExp;r.exports=n(function(){var l=i("(?<a>b)","g");return l.exec("b").groups.a!=="b"||"b".replace(l,"$<a>c")!=="bc"})},7750:(r,t,e)=>{var n=e(4117),i=TypeError;r.exports=function(l){if(n(l))throw new i("Can't call method on "+l);return l}},3389:(r,t,e)=>{var n=e(4576),i=e(3724),l=Object.getOwnPropertyDescriptor;r.exports=function(u){if(!i)return n[u];var h=l(n,u);return h&&h.value}},7633:(r,t,e)=>{var n=e(7751),i=e(2106),l=e(8227),u=e(3724),h=l("species");r.exports=function(v){var b=n(v);u&&b&&!b[h]&&i(b,h,{configurable:!0,get:function(){return this}})}},687:(r,t,e)=>{var n=e(4913).f,i=e(9297),l=e(8227)("toStringTag");r.exports=function(u,h,v){u&&!v&&(u=u.prototype),u&&!i(u,l)&&n(u,l,{configurable:!0,value:h})}},6119:(r,t,e)=>{var n=e(5745),i=e(3392),l=n("keys");r.exports=function(u){return l[u]||(l[u]=i(u))}},7629:(r,t,e)=>{var n=e(6395),i=e(4576),l=e(9433),u="__core-js_shared__",h=r.exports=i[u]||l(u,{});(h.versions||(h.versions=[])).push({version:"3.51.0",mode:n?"pure":"global",copyright:"© 2013–2025 Denis Pushkarev (zloirock.ru), 2025–2026 CoreJS Company (core-js.io). All rights reserved.",license:"https://github.com/zloirock/core-js/blob/v3.51.0/LICENSE",source:"https://github.com/zloirock/core-js"})},5745:(r,t,e)=>{var n=e(7629),i=Object.create||Object;r.exports=function(l,u){return n[l]||(n[l]=u||i(null))}},2293:(r,t,e)=>{var n=e(8551),i=e(5548),l=e(4117),u=e(8227)("species");r.exports=function(h,v){var b,w=n(h).constructor;return w===void 0||l(b=n(w)[u])?v:i(b)}},8183:(r,t,e)=>{var n=e(9504),i=e(1291),l=e(655),u=e(7750),h=n("".charAt),v=n("".charCodeAt),b=n("".slice),w=function(x){return function(P,O){var I,R,B=l(u(P)),z=i(O),W=B.length;return z<0||z>=W?x?"":void 0:(I=v(B,z))<55296||I>56319||z+1===W||(R=v(B,z+1))<56320||R>57343?x?h(B,z):I:x?b(B,z,z+2):R-56320+(I-55296<<10)+65536}};r.exports={L:w(!1),o:w(!0)}},4495:(r,t,e)=>{var n=e(9519),i=e(9039),l=e(4576).String;r.exports=!!Object.getOwnPropertySymbols&&!i(function(){var u=Symbol("symbol detection");return!l(u)||!(Object(u)instanceof Symbol)||!Symbol.sham&&n&&n<41})},9225:(r,t,e)=>{var n,i,l,u,h=e(4576),v=e(8745),b=e(6080),w=e(4901),x=e(9297),P=e(9039),O=e(397),I=e(7680),R=e(4055),B=e(2812),z=e(9544),W=e(6193),K=h.setImmediate,F=h.clearImmediate,$=h.process,N=h.Dispatch,V=h.Function,G=h.MessageChannel,ce=h.String,ge=0,p={},ne="onreadystatechange";P(function(){n=h.location});var de=function(Z){if(x(p,Z)){var L=p[Z];delete p[Z],L()}},se=function(Z){return function(){de(Z)}},ee=function(Z){de(Z.data)},U=function(Z){h.postMessage(ce(Z),n.protocol+"//"+n.host)};K&&F||(K=function(Z){B(arguments.length,1);var L=w(Z)?Z:V(Z),pe=I(arguments,1);return p[++ge]=function(){v(L,void 0,pe)},i(ge),ge},F=function(Z){delete p[Z]},W?i=function(Z){$.nextTick(se(Z))}:N&&N.now?i=function(Z){N.now(se(Z))}:G&&!z?(u=(l=new G).port2,l.port1.onmessage=ee,i=b(u.postMessage,u)):h.addEventListener&&w(h.postMessage)&&!h.importScripts&&n&&n.protocol!=="file:"&&!P(U)?(i=U,h.addEventListener("message",ee,!1)):i=ne in R("script")?function(Z){O.appendChild(R("script"))[ne]=function(){O.removeChild(this),de(Z)}}:function(Z){setTimeout(se(Z),0)}),r.exports={h:K,clear:F}},5610:(r,t,e)=>{var n=e(1291),i=Math.max,l=Math.min;r.exports=function(u,h){var v=n(u);return v<0?i(v+h,0):l(v,h)}},5397:(r,t,e)=>{var n=e(7055),i=e(7750);r.exports=function(l){return n(i(l))}},1291:(r,t,e)=>{var n=e(741);r.exports=function(i){var l=+i;return l!=l||l===0?0:n(l)}},8014:(r,t,e)=>{var n=e(1291),i=Math.min;r.exports=function(l){var u=n(l);return u>0?i(u,9007199254740991):0}},8981:(r,t,e)=>{var n=e(7750),i=Object;r.exports=function(l){return i(n(l))}},2777:(r,t,e)=>{var n=e(9565),i=e(34),l=e(757),u=e(5966),h=e(4270),v=e(8227),b=TypeError,w=v("toPrimitive");r.exports=function(x,P){if(!i(x)||l(x))return x;var O,I=u(x,w);if(I){if(P===void 0&&(P="default"),O=n(I,x,P),!i(O)||l(O))return O;throw new b("Can't convert object to primitive value")}return P===void 0&&(P="number"),h(x,P)}},6969:(r,t,e)=>{var n=e(2777),i=e(757);r.exports=function(l){var u=n(l,"string");return i(u)?u:u+""}},2140:(r,t,e)=>{var n={};n[e(8227)("toStringTag")]="z",r.exports=String(n)==="[object z]"},655:(r,t,e)=>{var n=e(6955),i=String;r.exports=function(l){if(n(l)==="Symbol")throw new TypeError("Cannot convert a Symbol value to a string");return i(l)}},6823:r=>{var t=String;r.exports=function(e){try{return t(e)}catch{return"Object"}}},3392:(r,t,e)=>{var n=e(9504),i=0,l=Math.random(),u=n(1.1.toString);r.exports=function(h){return"Symbol("+(h===void 0?"":h)+")_"+u(++i+l,36)}},7416:(r,t,e)=>{var n=e(9039),i=e(8227),l=e(3724),u=e(6395),h=i("iterator");r.exports=!n(function(){var v=new URL("b?a=1&b=2&c=3","https://a"),b=v.searchParams,w=new URLSearchParams("a=1&a=2&b=3"),x="";return v.pathname="c%20d",b.forEach(function(P,O){b.delete("b"),x+=O+P}),w.delete("a",2),w.delete("b",void 0),u&&(!v.toJSON||!w.has("a",1)||w.has("a",2)||!w.has("a",void 0)||w.has("b"))||!b.size&&(u||!l)||!b.sort||v.href!=="https://a/c%20d?a=1&c=3"||b.get("c")!=="3"||String(new URLSearchParams("?a=1"))!=="a=1"||!b[h]||new URL("https://a@b").username!=="a"||new URLSearchParams(new URLSearchParams("a=b")).get("a")!=="b"||new URL("https://тест").host!=="xn--e1aybc"||new URL("https://a#б").hash!=="#%D0%B1"||x!=="a1c3"||new URL("https://x",void 0).host!=="x"})},918:(r,t,e)=>{e(7337);var n=e(7751),i=e(9504),l=String.fromCharCode,u=n("String","fromCodePoint"),h=encodeURIComponent,v=parseInt,b=i("".charAt),w=i([].push),x=i("".replace),P=i("".slice),O=i(/./.exec),I="�",R=/^[0-9a-f]+$/i,B=/[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDFFF]/g,z=function($,N){var V=P($,N,N+2);return O(R,V)?v(V,16):NaN},W=function($){for(var N=0,V=128;V>0&&($&V)!==0;V>>=1)N++;return N},K=function($){var N=null,V=$.length;switch(V){case 1:N=$[0];break;case 2:N=(31&$[0])<<6|63&$[1];break;case 3:N=(15&$[0])<<12|(63&$[1])<<6|63&$[2];break;case 4:N=(7&$[0])<<18|(63&$[1])<<12|(63&$[2])<<6|63&$[3]}return N===null||N>1114111||N>=55296&&N<=57343||N<(V>3?65536:V>2?2048:V>1?128:0)?null:N},F=function($){return $.length===2?$:I};r.exports={decode:function($){for(var N=$.length,V="",G=0;G<N;){var ce=b($,G);if(ce==="%"){if(b($,G+1)==="%"||G+3>N){V+="%",G++;continue}var ge=z($,G+1);if(ge!=ge){V+=ce,G++;continue}G+=2;var p=W(ge);if(p===0)ce=l(ge);else{if(p===1||p>4){V+=I,G++;continue}for(var ne=[ge],de=1;de<p&&!(3+ ++G>N||b($,G)!=="%");){var se=z($,G+1);if(se!=se||se>191||se<128||de===1&&(ge===224&&se<160||ge===237&&se>159||ge===240&&se<144||ge===244&&se>143))break;w(ne,se),G+=2,de++}if(ne.length!==p){V+=I;continue}var ee=K(ne);if(ee===null){for(var U=0;U<p;U++)V+=I;G++;continue}ce=u(ee)}}V+=ce,G++}return V},encode:function($){try{return h($)}catch{return h(x($,B,F))}}}},7040:(r,t,e)=>{var n=e(4495);r.exports=n&&!Symbol.sham&&typeof Symbol.iterator=="symbol"},8686:(r,t,e)=>{var n=e(3724),i=e(9039);r.exports=n&&i(function(){return Object.defineProperty(function(){},"prototype",{value:42,writable:!1}).prototype!==42})},2812:r=>{var t=TypeError;r.exports=function(e,n){if(e<n)throw new t("Not enough arguments");return e}},8622:(r,t,e)=>{var n=e(4576),i=e(4901),l=n.WeakMap;r.exports=i(l)&&/native code/.test(String(l))},8227:(r,t,e)=>{var n=e(4576),i=e(5745),l=e(9297),u=e(3392),h=e(4495),v=e(7040),b=n.Symbol,w=i("wks"),x=v?b.for||b:b&&b.withoutSetter||u;r.exports=function(P){return l(w,P)||(w[P]=h&&l(b,P)?b[P]:x("Symbol."+P)),w[P]}},8350:(r,t,e)=>{var n=e(6518),i=e(259),l=e(9306),u=e(8981),h=e(6198),v=e(1469);n({target:"Array",proto:!0},{flatMap:function(b){var w,x=u(this),P=h(x);return l(b),w=v(x,0),i(w,x,x,P,0,1,b,arguments.length>1?arguments[1]:void 0),w}})},4423:(r,t,e)=>{var n=e(6518),i=e(9617).m,l=e(9039),u=e(6469),h=l(function(){return!Array(1).includes()}),v=l(function(){return[,1].includes(void 0,1)});n({target:"Array",proto:!0,forced:h||v},{includes:function(b){return i(this,b,arguments.length>1?arguments[1]:void 0)}}),u("includes")},3792:(r,t,e)=>{var n=e(5397),i=e(6469),l=e(6269),u=e(1181),h=e(4913).f,v=e(1088),b=e(2529),w=e(6395),x=e(3724),P="Array Iterator",O=u.set,I=u.getterFor(P);r.exports=v(Array,"Array",function(B,z){O(this,{type:P,target:n(B),index:0,kind:z})},function(){var B=I(this),z=B.target,W=B.index++;if(!z||W>=z.length)return B.target=null,b(void 0,!0);switch(B.kind){case"keys":return b(W,!1);case"values":return b(z[W],!1)}return b([W,z[W]],!1)},"values");var R=l.Arguments=l.Array;if(i("keys"),i("values"),i("entries"),!w&&x&&R.name!=="values")try{h(R,"name",{value:"values"})}catch{}},2712:(r,t,e)=>{var n=e(6518),i=e(926).k,l=e(4598),u=e(9519);n({target:"Array",proto:!0,forced:!e(6193)&&u>79&&u<83||!l("reduce")},{reduce:function(h){var v=arguments.length;return i(this,h,v,v>1?arguments[1]:void 0)}})},4490:(r,t,e)=>{var n=e(6518),i=e(9504),l=e(4376),u=i([].reverse),h=[1,2];n({target:"Array",proto:!0,forced:String(h)===String(h.reverse())},{reverse:function(){return l(this)&&(this.length=this.length),u(this)}})},6910:(r,t,e)=>{var n=e(6518),i=e(9504),l=e(9306),u=e(8981),h=e(6198),v=e(4606),b=e(655),w=e(9039),x=e(4488),P=e(4598),O=e(3709),I=e(3763),R=e(9519),B=e(3607),z=[],W=i(z.sort),K=i(z.push),F=w(function(){z.sort(void 0)}),$=w(function(){z.sort(null)}),N=P("sort"),V=!w(function(){if(R)return R<70;if(!(O&&O>3)){if(I)return!0;if(B)return B<603;var G,ce,ge,p,ne="";for(G=65;G<76;G++){switch(ce=String.fromCharCode(G),G){case 66:case 69:case 70:case 72:ge=3;break;case 68:case 71:ge=4;break;default:ge=2}for(p=0;p<47;p++)z.push({k:ce+p,v:ge})}for(z.sort(function(de,se){return se.v-de.v}),p=0;p<z.length;p++)ce=z[p].k.charAt(0),ne.charAt(ne.length-1)!==ce&&(ne+=ce);return ne!=="DGBEFHACIJK"}});n({target:"Array",proto:!0,forced:F||!$||!N||!V},{sort:function(G){G!==void 0&&l(G);var ce=u(this);if(V)return G===void 0?W(ce):W(ce,G);var ge,p,ne=[],de=h(ce);for(p=0;p<de;p++)p in ce&&K(ne,ce[p]);for(x(ne,(function(se){return function(ee,U){if(U===void 0)return-1;if(ee===void 0)return 1;if(se!==void 0)return+se(ee,U)||0;var Z=b(ee),L=b(U);return Z===L?0:Z>L?1:-1}})(G)),ge=h(ne),p=0;p<ge;)ce[p]=ne[p++];for(;p<de;)v(ce,p++);return ce}})},237:(r,t,e)=>{e(6469)("flatMap")},6499:(r,t,e)=>{var n=e(6518),i=e(9565),l=e(9306),u=e(6043),h=e(1103),v=e(2652);n({target:"Promise",stat:!0,forced:e(537)},{all:function(b){var w=this,x=u.f(w),P=x.resolve,O=x.reject,I=h(function(){var R=l(w.resolve),B=[],z=0,W=1;v(b,function(K){var F=z++,$=!1;W++,i(R,w,K).then(function(N){$||($=!0,B[F]=N,--W||P(B))},O)}),--W||P(B)});return I.error&&O(I.value),x.promise}})},2003:(r,t,e)=>{var n=e(6518),i=e(6395),l=e(916).CONSTRUCTOR,u=e(550),h=e(7751),v=e(4901),b=e(6840),w=u&&u.prototype;if(n({target:"Promise",proto:!0,forced:l,real:!0},{catch:function(P){return this.then(void 0,P)}}),!i&&v(u)){var x=h("Promise").prototype.catch;w.catch!==x&&b(w,"catch",x,{unsafe:!0})}},436:(r,t,e)=>{var n,i,l,u,h=e(6518),v=e(6395),b=e(6193),w=e(4576),x=e(9167),P=e(9565),O=e(6840),I=e(2967),R=e(687),B=e(7633),z=e(9306),W=e(4901),K=e(34),F=e(679),$=e(2293),N=e(9225).h,V=e(1955),G=e(3138),ce=e(1103),ge=e(8265),p=e(1181),ne=e(550),de=e(916),se=e(6043),ee="Promise",U=de.CONSTRUCTOR,Z=de.REJECTION_EVENT,L=de.SUBCLASSING,pe=p.getterFor(ee),Ie=p.set,je=ne&&ne.prototype,tt=ne,Ve=je,ve=w.TypeError,Ye=w.document,kt=w.process,nt=se.f,Pt=nt,Be=!!(Ye&&Ye.createEvent&&w.dispatchEvent),J="unhandledrejection",Se=function(_e){var Fe;return!(!K(_e)||!W(Fe=_e.then))&&Fe},xe=function(_e,Fe){var Ue,Le,lt,ct=Fe.value,Bt=Fe.state===1,Rt=Bt?_e.ok:_e.fail,fn=_e.resolve,we=_e.reject,Ae=_e.domain;try{Rt?(Bt||(Fe.rejection===2&&et(Fe),Fe.rejection=1),Rt===!0?Ue=ct:(Ae&&Ae.enter(),Ue=Rt(ct),Ae&&(Ae.exit(),lt=!0)),Ue===_e.promise?we(new ve("Promise-chain cycle")):(Le=Se(Ue))?P(Le,Ue,fn,we):fn(Ue)):we(ct)}catch(Ne){Ae&&!lt&&Ae.exit(),we(Ne)}},De=function(_e,Fe){_e.notified||(_e.notified=!0,V(function(){for(var Ue,Le=_e.reactions;Ue=Le.get();)xe(Ue,_e);_e.notified=!1,Fe&&!_e.rejection&&Te(_e)}))},Re=function(_e,Fe,Ue){var Le,lt;Be?((Le=Ye.createEvent("Event")).promise=Fe,Le.reason=Ue,Le.initEvent(_e,!1,!0),w.dispatchEvent(Le)):Le={promise:Fe,reason:Ue},!Z&&(lt=w["on"+_e])?lt(Le):_e===J&&G("Unhandled promise rejection",Ue)},Te=function(_e){P(N,w,function(){var Fe,Ue=_e.facade,Le=_e.value;if(ot(_e)&&(Fe=ce(function(){b?kt.emit("unhandledRejection",Le,Ue):Re(J,Ue,Le)}),_e.rejection=b||ot(_e)?2:1,Fe.error))throw Fe.value})},ot=function(_e){return _e.rejection!==1&&!_e.parent},et=function(_e){P(N,w,function(){var Fe=_e.facade;b?kt.emit("rejectionHandled",Fe):Re("rejectionhandled",Fe,_e.value)})},ze=function(_e,Fe,Ue){return function(Le){_e(Fe,Le,Ue)}},Pe=function(_e,Fe,Ue){_e.done||(_e.done=!0,Ue&&(_e=Ue),_e.value=Fe,_e.state=2,De(_e,!0))},at=function(_e,Fe,Ue){if(!_e.done){_e.done=!0,Ue&&(_e=Ue);try{if(_e.facade===Fe)throw new ve("Promise can't be resolved itself");var Le=Se(Fe);Le?V(function(){var lt={done:!1};try{P(Le,Fe,ze(at,lt,_e),ze(Pe,lt,_e))}catch(ct){Pe(lt,ct,_e)}}):(_e.value=Fe,_e.state=1,De(_e,!1))}catch(lt){Pe({done:!1},lt,_e)}}};if(U&&(Ve=(tt=function(_e){F(this,Ve),z(_e),P(n,this);var Fe=pe(this);try{_e(ze(at,Fe),ze(Pe,Fe))}catch(Ue){Pe(Fe,Ue)}}).prototype,(n=function(_e){Ie(this,{type:ee,done:!1,notified:!1,parent:!1,reactions:new ge,rejection:!1,state:0,value:null})}).prototype=O(Ve,"then",function(_e,Fe){var Ue=pe(this),Le=nt($(this,tt));return Ue.parent=!0,Le.ok=!W(_e)||_e,Le.fail=W(Fe)&&Fe,Le.domain=b?kt.domain:void 0,Ue.state===0?Ue.reactions.add(Le):V(function(){xe(Le,Ue)}),Le.promise}),i=function(){var _e=new n,Fe=pe(_e);this.promise=_e,this.resolve=ze(at,Fe),this.reject=ze(Pe,Fe)},se.f=nt=function(_e){return _e===tt||_e===l?new i(_e):Pt(_e)},!v&&W(ne)&&je!==Object.prototype)){u=je.then,L||O(je,"then",function(_e,Fe){var Ue=this;return new tt(function(Le,lt){P(u,Ue,Le,lt)}).then(_e,Fe)},{unsafe:!0});try{delete je.constructor}catch{}I&&I(je,Ve)}h({global:!0,constructor:!0,wrap:!0,forced:U},{Promise:tt}),l=x.Promise,R(tt,ee,!1,!0),B(ee)},3362:(r,t,e)=>{e(436),e(6499),e(2003),e(7743),e(1481),e(280)},7743:(r,t,e)=>{var n=e(6518),i=e(9565),l=e(9306),u=e(6043),h=e(1103),v=e(2652);n({target:"Promise",stat:!0,forced:e(537)},{race:function(b){var w=this,x=u.f(w),P=x.reject,O=h(function(){var I=l(w.resolve);v(b,function(R){i(I,w,R).then(x.resolve,P)})});return O.error&&P(O.value),x.promise}})},1481:(r,t,e)=>{var n=e(6518),i=e(6043);n({target:"Promise",stat:!0,forced:e(916).CONSTRUCTOR},{reject:function(l){var u=i.f(this);return(0,u.reject)(l),u.promise}})},280:(r,t,e)=>{var n=e(6518),i=e(7751),l=e(6395),u=e(550),h=e(916).CONSTRUCTOR,v=e(3438),b=i("Promise"),w=l&&!h;n({target:"Promise",stat:!0,forced:l||h},{resolve:function(x){return v(w&&this===b?u:this,x)}})},4864:(r,t,e)=>{var n=e(3724),i=e(4576),l=e(9504),u=e(2796),h=e(3167),v=e(6699),b=e(2360),w=e(8480).f,x=e(1625),P=e(788),O=e(655),I=e(1034),R=e(8429),B=e(1056),z=e(6840),W=e(9039),K=e(9297),F=e(1181).enforce,$=e(7633),N=e(8227),V=e(3635),G=e(8814),ce=N("match"),ge=i.RegExp,p=ge.prototype,ne=i.SyntaxError,de=l(p.exec),se=l("".charAt),ee=l("".replace),U=l("".indexOf),Z=l("".slice),L=/^\?<[^\s\d!#%&*+<=>@^][^\s!#%&*+<=>@^]*>/,pe=/a/g,Ie=/a/g,je=new ge(pe)!==pe,tt=R.MISSED_STICKY,Ve=R.UNSUPPORTED_Y;if(u("RegExp",n&&(!je||tt||V||G||W(function(){return Ie[ce]=!1,ge(pe)!==pe||ge(Ie)===Ie||String(ge(pe,"i"))!=="/a/i"})))){for(var ve=function(nt,Pt){var Be,J,Se,xe,De,Re,Te=x(p,this),ot=P(nt),et=Pt===void 0,ze=[],Pe=nt;if(!Te&&ot&&et&&nt.constructor===ve)return nt;if((ot||x(p,nt))&&(nt=nt.source,et&&(Pt=I(Pe))),nt=nt===void 0?"":O(nt),Pt=Pt===void 0?"":O(Pt),Pe=nt,V&&"dotAll"in pe&&(J=!!Pt&&U(Pt,"s")>-1)&&(Pt=ee(Pt,/s/g,"")),Be=Pt,tt&&"sticky"in pe&&(Se=!!Pt&&U(Pt,"y")>-1)&&Ve&&(Pt=ee(Pt,/y/g,"")),G&&(xe=(function(at){for(var _e,Fe=at.length,Ue=0,Le="",lt=[],ct=b(null),Bt=!1,Rt=!1,fn=0,we="";Ue<Fe;Ue++){if((_e=se(at,Ue))==="\\"){if(_e+=se(at,++Ue),!Rt&&se(_e,1)==="\\"){Le+="\\x5c";continue}}else if(_e==="]")Bt=!1;else if(!Bt)switch(!0){case _e==="[":Bt=!0;break;case _e==="(":Le+=_e,de(L,Z(at,Ue+1))?(Ue+=2,Rt=!0,fn++):se(at,Ue+1)!=="?"&&fn++;continue;case(_e===">"&&Rt):if(we===""||K(ct,we))throw new ne("Invalid capture group name");ct[we]=!0,lt[lt.length]=[we,fn],Rt=!1,we="";continue}Rt?we+=_e:Le+=_e}for(var Ae=0;Ae<lt.length;Ae++)for(var Ne="\\k<"+lt[Ae][0]+">",be="\\"+lt[Ae][1];U(Le,Ne)>-1;)Le=ee(Le,Ne,be);return[Le,lt]})(nt),nt=xe[0],ze=xe[1]),De=h(ge(nt,Pt),Te?this:p,ve),(J||Se||ze.length)&&(Re=F(De),J&&(Re.dotAll=!0,Re.raw=ve((function(at){for(var _e,Fe=at.length,Ue=0,Le="",lt=!1;Ue<Fe;Ue++)(_e=se(at,Ue))!=="\\"?lt||_e!=="."?(_e==="["?lt=!0:_e==="]"&&(lt=!1),Le+=_e):Le+="[\\s\\S]":Le+=_e+se(at,++Ue);return Le})(nt),Be)),Se&&(Re.sticky=!0),ze.length&&(Re.groups=ze)),nt!==Pe)try{v(De,"source",Pe===""?"(?:)":Pe)}catch{}return De},Ye=w(ge),kt=0;Ye.length>kt;)B(ve,ge,Ye[kt++]);p.constructor=ve,ve.prototype=p,z(i,"RegExp",ve,{constructor:!0})}$("RegExp")},7495:(r,t,e)=>{var n=e(6518),i=e(7323);n({target:"RegExp",proto:!0,forced:/./.exec!==i},{exec:i})},7337:(r,t,e)=>{var n=e(6518),i=e(9504),l=e(5610),u=RangeError,h=String.fromCharCode,v=String.fromCodePoint,b=i([].join);n({target:"String",stat:!0,arity:1,forced:!!v&&v.length!==1},{fromCodePoint:function(w){for(var x,P=[],O=arguments.length,I=0;O>I;){if(l(x=+arguments[I],1114111)!==x)throw new u(x+" is not a valid code point");P[I++]=x<65536?h(x):h(55296+((x-=65536)>>10),x%1024+56320)}return b(P,"")}})},5440:(r,t,e)=>{var n=e(8745),i=e(9565),l=e(9504),u=e(9228),h=e(9039),v=e(8551),b=e(4901),w=e(34),x=e(1291),P=e(8014),O=e(655),I=e(7750),R=e(7829),B=e(5966),z=e(2478),W=e(1034),K=e(6682),F=e(8227)("replace"),$=Math.max,N=Math.min,V=l([].concat),G=l([].push),ce=l("".indexOf),ge=l("".slice),p=function(se){return se===void 0?se:String(se)},ne="a".replace(/./,"$0")==="$0",de=!!/./[F]&&/./[F]("a","$0")==="";u("replace",function(se,ee,U){var Z=de?"$":"$0";return[function(L,pe){var Ie=I(this),je=w(L)?B(L,F):void 0;return je?i(je,L,Ie,pe):i(ee,O(Ie),L,pe)},function(L,pe){var Ie=v(this),je=O(L),tt=b(pe);tt||(pe=O(pe));var Ve=O(W(Ie));if(typeof pe=="string"&&!~ce(pe,Z)&&!~ce(pe,"$<")&&!~ce(Ve,"y")){var ve=U(ee,Ie,je,pe);if(ve.done)return ve.value}var Ye,kt=!!~ce(Ve,"g");kt&&(Ye=!!~ce(Ve,"u")||!!~ce(Ve,"v"),Ie.lastIndex=0);for(var nt,Pt=[];(nt=K(Ie,je))!==null&&(G(Pt,nt),kt);)O(nt[0])===""&&(Ie.lastIndex=R(je,P(Ie.lastIndex),Ye));for(var Be="",J=0,Se=0;Se<Pt.length;Se++){for(var xe,De=O((nt=Pt[Se])[0]),Re=$(N(x(nt.index),je.length),0),Te=[],ot=1;ot<nt.length;ot++)G(Te,p(nt[ot]));var et=nt.groups;if(tt){var ze=V([De],Te,Re,je);et!==void 0&&G(ze,et),xe=O(n(pe,void 0,ze))}else xe=z(De,je,Re,Te,et,pe);Re>=J&&(Be+=ge(je,J,Re)+xe,J=Re+De.length)}return Be+ge(je,J)}]},!!h(function(){var se=/./;return se.exec=function(){var ee=[];return ee.groups={a:"7"},ee},"".replace(se,"$<a>")!=="7"})||!ne||de)},9463:(r,t,e)=>{var n=e(6518),i=e(3724),l=e(4576),u=e(9565),h=e(9504),v=e(9297),b=e(4901),w=e(1625),x=e(655),P=e(2106),O=e(7740),I=l.Symbol,R=I&&I.prototype;if(i&&b(I)&&(!("description"in R)||I().description!==void 0)){var B={},z=function(){var ce=arguments.length<1||arguments[0]===void 0?void 0:x(arguments[0]),ge=w(R,this)?new I(ce):ce===void 0?I():I(ce);return ce===""&&(B[ge]=!0),ge};O(z,I);var W=z.for;z.for=function(ce){var ge=x(ce),p=u(W,this,ge);return ge===""&&(B[p]=!0),p},z.prototype=R,R.constructor=z;var K=String(I("description detection"))==="Symbol(description detection)",F=h(R.valueOf),$=h(R.toString),N=/^Symbol\((.*)\)[^)]+$/,V=h("".replace),G=h("".slice);P(R,"description",{configurable:!0,get:function(){var ce=F(this);if(v(B,ce))return"";var ge=$(ce),p=K?G(ge,7,-1):V(ge,N,"$1");return p===""?void 0:p}}),n({global:!0,constructor:!0,forced:!0},{Symbol:z})}},2953:(r,t,e)=>{var n=e(4576),i=e(7400),l=e(9296),u=e(3792),h=e(6699),v=e(687),b=e(8227)("iterator"),w=u.values,x=function(O,I){if(O){if(O[b]!==w)try{h(O,b,w)}catch{O[b]=w}if(v(O,I,!0),i[I]){for(var R in u)if(O[R]!==u[R])try{h(O,R,u[R])}catch{O[R]=u[R]}}}};for(var P in i)x(n[P]&&n[P].prototype,P);x(l,"DOMTokenList")},8406:(r,t,e)=>{e(3792);var n=e(6518),i=e(4576),l=e(3389),u=e(9565),h=e(9504),v=e(3724),b=e(7416),w=e(918),x=e(6840),P=e(2106),O=e(6279),I=e(687),R=e(3994),B=e(1181),z=e(679),W=e(4901),K=e(9297),F=e(6080),$=e(6955),N=e(8551),V=e(34),G=e(655),ce=e(2360),ge=e(6980),p=e(8563),ne=e(3085),de=e(2529),se=e(2812),ee=e(8227),U=e(4488),Z=ee("iterator"),L="URLSearchParams",pe=L+"Iterator",Ie=B.set,je=B.getterFor(L),tt=B.getterFor(pe),Ve=w.decode,ve=w.encode,Ye=l("fetch"),kt=l("Request"),nt=l("Headers"),Pt=kt&&kt.prototype,Be=nt&&nt.prototype,J=i.TypeError,Se=h("".charAt),xe=h([].join),De=h([].push),Re=h("".replace),Te=h([].shift),ot=h([].splice),et=h("".split),ze=h("".slice),Pe=/\+/g,at=function(be){return Ve(Re(be,Pe," "))},_e=/[!'()~]|%20/g,Fe={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+"},Ue=function(be){return Fe[be]},Le=function(be){return Re(ve(be),_e,Ue)},lt=R(function(be,He){Ie(this,{type:pe,target:je(be).entries,index:0,kind:He})},L,function(){var be=tt(this),He=be.target,Je=be.index++;if(!He||Je>=He.length)return be.target=null,de(void 0,!0);var Ke=He[Je];switch(be.kind){case"keys":return de(Ke.key,!1);case"values":return de(Ke.value,!1)}return de([Ke.key,Ke.value],!1)},!0),ct=function(be){this.entries=[],this.url=null,be!==void 0&&(V(be)?this.parseObject(be):this.parseQuery(typeof be=="string"?Se(be,0)==="?"?ze(be,1):be:G(be)))};ct.prototype={type:L,bindURL:function(be){this.url=be,this.update()},parseObject:function(be){var He,Je,Ke,dt,Mt,sn,Et,$t=this.entries,An=ne(be);if(An)for(Je=(He=p(be,An)).next;!(Ke=u(Je,He)).done;){if(Mt=(dt=p(N(Ke.value))).next,(sn=u(Mt,dt)).done||(Et=u(Mt,dt)).done||!u(Mt,dt).done)throw new J("Expected sequence with length 2");De($t,{key:G(sn.value),value:G(Et.value)})}else for(var Mn in be)K(be,Mn)&&De($t,{key:Mn,value:G(be[Mn])})},parseQuery:function(be){if(be)for(var He,Je,Ke=this.entries,dt=et(be,"&"),Mt=0;Mt<dt.length;)(He=dt[Mt++]).length&&(Je=et(He,"="),De(Ke,{key:at(Te(Je)),value:at(xe(Je,"="))}))},serialize:function(){for(var be,He=this.entries,Je=[],Ke=0;Ke<He.length;)be=He[Ke++],De(Je,Le(be.key)+"="+Le(be.value));return xe(Je,"&")},update:function(){this.entries.length=0,this.parseQuery(this.url.query)},updateURL:function(){this.url&&this.url.update()}};var Bt=function(){z(this,Rt);var be=Ie(this,new ct(arguments.length>0?arguments[0]:void 0));v||(this.size=be.entries.length)},Rt=Bt.prototype;if(O(Rt,{append:function(be,He){var Je=je(this);se(arguments.length,2),De(Je.entries,{key:G(be),value:G(He)}),v||this.size++,Je.updateURL()},delete:function(be){for(var He=je(this),Je=se(arguments.length,1),Ke=He.entries,dt=G(be),Mt=Je<2?void 0:arguments[1],sn=Mt===void 0?Mt:G(Mt),Et=0;Et<Ke.length;){var $t=Ke[Et];$t.key!==dt||sn!==void 0&&$t.value!==sn?Et++:ot(Ke,Et,1)}v||(this.size=Ke.length),He.updateURL()},get:function(be){var He=je(this).entries;se(arguments.length,1);for(var Je=G(be),Ke=0;Ke<He.length;Ke++)if(He[Ke].key===Je)return He[Ke].value;return null},getAll:function(be){var He=je(this).entries;se(arguments.length,1);for(var Je=G(be),Ke=[],dt=0;dt<He.length;dt++)He[dt].key===Je&&De(Ke,He[dt].value);return Ke},has:function(be){for(var He=je(this).entries,Je=se(arguments.length,1),Ke=G(be),dt=Je<2?void 0:arguments[1],Mt=dt===void 0?dt:G(dt),sn=0;sn<He.length;){var Et=He[sn++];if(Et.key===Ke&&(Mt===void 0||Et.value===Mt))return!0}return!1},set:function(be,He){var Je=je(this);se(arguments.length,2);for(var Ke,dt=Je.entries,Mt=!1,sn=G(be),Et=G(He),$t=0;$t<dt.length;$t++)(Ke=dt[$t]).key===sn&&(Mt?ot(dt,$t--,1):(Mt=!0,Ke.value=Et));Mt||De(dt,{key:sn,value:Et}),v||(this.size=dt.length),Je.updateURL()},sort:function(){var be=je(this);U(be.entries,function(He,Je){return He.key>Je.key?1:-1}),be.updateURL()},forEach:function(be){for(var He,Je=je(this).entries,Ke=F(be,arguments.length>1?arguments[1]:void 0),dt=0;dt<Je.length;)Ke((He=Je[dt++]).value,He.key,this)},keys:function(){return new lt(this,"keys")},values:function(){return new lt(this,"values")},entries:function(){return new lt(this,"entries")}},{enumerable:!0}),x(Rt,Z,Rt.entries,{name:"entries"}),x(Rt,"toString",function(){return je(this).serialize()},{enumerable:!0}),v&&P(Rt,"size",{get:function(){return je(this).entries.length},configurable:!0,enumerable:!0}),I(Bt,L),n({global:!0,constructor:!0,forced:!b},{URLSearchParams:Bt}),!b&&W(nt)){var fn=h(Be.has),we=h(Be.set),Ae=function(be){if(V(be)){var He,Je=be.body;if($(Je)===L)return He=be.headers?new nt(be.headers):new nt,fn(He,"content-type")||we(He,"content-type","application/x-www-form-urlencoded;charset=UTF-8"),ce(be,{body:ge(0,G(Je)),headers:ge(0,He)})}return be};if(W(Ye)&&n({global:!0,enumerable:!0,dontCallGetSet:!0,forced:!0},{fetch:function(be){return Ye(be,arguments.length>1?Ae(arguments[1]):{})}}),W(kt)){var Ne=function(be){return z(this,Pt),new kt(be,arguments.length>1?Ae(arguments[1]):{})};Pt.constructor=Ne,Ne.prototype=Pt,n({global:!0,constructor:!0,dontCallGetSet:!0,forced:!0},{Request:Ne})}}r.exports={URLSearchParams:Bt,getState:je}},8408:(r,t,e)=>{e(8406)},5535:(r,t,e)=>{const n=e(9541).ge.I,i=()=>document.createComment(""),l={};e.d(t,["Dx",0,(u,h,v)=>{var b;const w=u._$AA.parentNode,x=h===void 0?u._$AB:h._$AA;if(v===void 0){const P=w.insertBefore(i(),x),O=w.insertBefore(i(),x);v=new n(P,O,u,u.options)}else{const P=v._$AB.nextSibling,O=v._$AM,I=O!==u;if(I){let R;(b=v._$AQ)===null||b===void 0||b.call(v,u),v._$AM=u,v._$AP!==void 0&&(R=u._$AU)!==O._$AU&&v._$AP(R)}if(P!==x||I){let R=v._$AA;for(;R!==P;){const B=R.nextSibling;w.insertBefore(R,x),R=B}}}return v},"KO",0,u=>{var h;(h=u._$AP)===null||h===void 0||h.call(u,!1,!0);let v=u._$AA;const b=u._$AB.nextSibling;for(;v!==b;){const w=v.nextSibling;v.remove(),v=w}},"Rt",0,u=>u.strings===void 0,"cN",0,u=>u._$AH,"lx",0,function(u,h){let v=arguments.length>2&&arguments[2]!==void 0?arguments[2]:u;return u._$AI(h,v),u},"mY",0,function(u){let h=arguments.length>1&&arguments[1]!==void 0?arguments[1]:l;return u._$AH=h}])},3663:(r,t,e)=>{e.d(t,{OA:()=>n,WL:()=>i}),e(3792),e(2953);const n={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6};class i{constructor(u){}get _$AU(){return this._$AM._$AU}_$AT(u,h,v){this._$Ct=u,this._$AM=h,this._$Ci=v}_$AS(u,h){return this.update(u,h)}update(u,h){return this.render(...h)}}e.d(t,["u$",0,l=>function(){for(var u=arguments.length,h=new Array(u),v=0;v<u;v++)h[v]=arguments[v];return{_$litDirective$:l,values:h}}])},9541:(r,t,e)=>{var n;function i(Be,J){(J==null||J>Be.length)&&(J=Be.length);for(var Se=0,xe=Array(J);Se<J;Se++)xe[Se]=Be[Se];return xe}e(9463),e(3792),e(4864),e(7495),e(2953);const l=window,u=l.trustedTypes,h=u?u.createPolicy("lit-html",{createHTML:Be=>Be}):void 0,v="$lit$",b="lit$".concat((Math.random()+"").slice(9),"$"),w="?"+b,x="<".concat(w,">"),P=document,O=()=>P.createComment(""),I=Be=>Be===null||typeof Be!="object"&&typeof Be!="function",R=Array.isArray,B=Be=>R(Be)||typeof Be?.[Symbol.iterator]=="function",z=`[ 	
\f\r]`,W=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,K=/-->/g,F=/>/g,$=RegExp(">|".concat(z,`(?:([^\\s"'>=/]+)(`).concat(z,"*=").concat(z,`*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`),"g"),N=/'/g,V=/"/g,G=/^(?:script|style|textarea|title)$/i,ce=Be=>function(J){for(var Se=arguments.length,xe=new Array(Se>1?Se-1:0),De=1;De<Se;De++)xe[De-1]=arguments[De];return{_$litType$:Be,strings:J,values:xe}},ge=ce(1),p=Symbol.for("lit-noChange"),ne=Symbol.for("lit-nothing"),de=new WeakMap,se=P.createTreeWalker(P,129,null,!1);function ee(Be,J){if(!Array.isArray(Be)||!Be.hasOwnProperty("raw"))throw Error("invalid template strings array");return h!==void 0?h.createHTML(J):J}const U=(Be,J)=>{const Se=Be.length-1,xe=[];let De,Re=J===2?"<svg>":"",Te=W;for(let ot=0;ot<Se;ot++){const et=Be[ot];let ze,Pe,at=-1,_e=0;for(;_e<et.length&&(Te.lastIndex=_e,Pe=Te.exec(et),Pe!==null);)_e=Te.lastIndex,Te===W?Pe[1]==="!--"?Te=K:Pe[1]!==void 0?Te=F:Pe[2]!==void 0?(G.test(Pe[2])&&(De=RegExp("</"+Pe[2],"g")),Te=$):Pe[3]!==void 0&&(Te=$):Te===$?Pe[0]===">"?(Te=De??W,at=-1):Pe[1]===void 0?at=-2:(at=Te.lastIndex-Pe[2].length,ze=Pe[1],Te=Pe[3]===void 0?$:Pe[3]==='"'?V:N):Te===V||Te===N?Te=$:Te===K||Te===F?Te=W:(Te=$,De=void 0);const Fe=Te===$&&Be[ot+1].startsWith("/>")?" ":"";Re+=Te===W?et+x:at>=0?(xe.push(ze),et.slice(0,at)+v+et.slice(at)+b+Fe):et+b+(at===-2?(xe.push(void 0),ot):Fe)}return[ee(Be,Re+(Be[Se]||"<?>")+(J===2?"</svg>":"")),xe]};class Z{constructor(J,Se){let xe,De=J.strings,Re=J._$litType$;this.parts=[];let Te=0,ot=0;const et=De.length-1,ze=this.parts,Pe=(function(Fe,Ue){return(function(Le,lt){var ct=Le==null?null:typeof Symbol<"u"&&Le[Symbol.iterator]||Le["@@iterator"];if(Array.isArray(Le)&&(ct==null||ct===(typeof Symbol<"u"&&[][Symbol.iterator])||ct===[]["@@iterator"]))return Le;if(ct!=null){var Bt,Rt,fn,we,Ae=[],Ne=!0,be=!1;try{if(fn=(ct=ct.call(Le)).next,lt!==0)for(;!(Ne=(Bt=fn.call(ct)).done)&&(Ae.push(Bt.value),Ae.length!==lt);Ne=!0);}catch(He){be=!0,Rt=He}finally{try{if(!Ne&&ct.return!=null&&(we=ct.return(),Object(we)!==we))return}finally{if(be)throw Rt}}return Ae}})(Fe,Ue)||(function(Le,lt){if(Le){if(typeof Le=="string")return i(Le,lt);var ct={}.toString.call(Le).slice(8,-1);return ct==="Object"&&Le.constructor&&(ct=Le.constructor.name),ct==="Map"||ct==="Set"?Array.from(Le):ct==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(ct)?i(Le,lt):void 0}})(Fe,Ue)||(function(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)})()})(U(De,Re),2),at=Pe[0],_e=Pe[1];if(this.el=Z.createElement(at,Se),se.currentNode=this.el.content,Re===2){const Fe=this.el.content,Ue=Fe.firstChild;Ue.remove(),Fe.append(...Ue.childNodes)}for(;(xe=se.nextNode())!==null&&ze.length<et;){if(xe.nodeType===1){if(xe.hasAttributes()){const Fe=[];for(const Ue of xe.getAttributeNames())if(Ue.endsWith(v)||Ue.startsWith(b)){const Le=_e[ot++];if(Fe.push(Ue),Le!==void 0){const lt=xe.getAttribute(Le.toLowerCase()+v).split(b),ct=/([.?@])?(.*)/.exec(Le);ze.push({type:1,index:Te,name:ct[2],strings:lt,ctor:ct[1]==="."?tt:ct[1]==="?"?ve:ct[1]==="@"?Ye:je})}else ze.push({type:6,index:Te})}for(const Ue of Fe)xe.removeAttribute(Ue)}if(G.test(xe.tagName)){const Fe=xe.textContent.split(b),Ue=Fe.length-1;if(Ue>0){xe.textContent=u?u.emptyScript:"";for(let Le=0;Le<Ue;Le++)xe.append(Fe[Le],O()),se.nextNode(),ze.push({type:2,index:++Te});xe.append(Fe[Ue],O())}}}else if(xe.nodeType===8)if(xe.data===w)ze.push({type:2,index:Te});else{let Fe=-1;for(;(Fe=xe.data.indexOf(b,Fe+1))!==-1;)ze.push({type:7,index:Te}),Fe+=b.length-1}Te++}}static createElement(J,Se){const xe=P.createElement("template");return xe.innerHTML=J,xe}}function L(Be,J){let Se=arguments.length>2&&arguments[2]!==void 0?arguments[2]:Be,xe=arguments.length>3?arguments[3]:void 0;var De,Re,Te,ot;if(J===p)return J;let et=xe!==void 0?(De=Se._$Co)===null||De===void 0?void 0:De[xe]:Se._$Cl;const ze=I(J)?void 0:J._$litDirective$;return et?.constructor!==ze&&((Re=et?._$AO)===null||Re===void 0||Re.call(et,!1),ze===void 0?et=void 0:(et=new ze(Be),et._$AT(Be,Se,xe)),xe!==void 0?((Te=(ot=Se)._$Co)!==null&&Te!==void 0?Te:ot._$Co=[])[xe]=et:Se._$Cl=et),et!==void 0&&(J=L(Be,et._$AS(Be,J.values),et,xe)),J}class pe{constructor(J,Se){this._$AV=[],this._$AN=void 0,this._$AD=J,this._$AM=Se}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(J){var Se;const xe=this._$AD,De=xe.el.content,Re=xe.parts,Te=((Se=J?.creationScope)!==null&&Se!==void 0?Se:P).importNode(De,!0);se.currentNode=Te;let ot=se.nextNode(),et=0,ze=0,Pe=Re[0];for(;Pe!==void 0;){if(et===Pe.index){let at;Pe.type===2?at=new Ie(ot,ot.nextSibling,this,J):Pe.type===1?at=new Pe.ctor(ot,Pe.name,Pe.strings,this,J):Pe.type===6&&(at=new kt(ot,this,J)),this._$AV.push(at),Pe=Re[++ze]}et!==Pe?.index&&(ot=se.nextNode(),et++)}return se.currentNode=P,Te}v(J){let Se=0;for(const xe of this._$AV)xe!==void 0&&(xe.strings!==void 0?(xe._$AI(J,xe,Se),Se+=xe.strings.length-2):xe._$AI(J[Se])),Se++}}class Ie{constructor(J,Se,xe,De){var Re;this.type=2,this._$AH=ne,this._$AN=void 0,this._$AA=J,this._$AB=Se,this._$AM=xe,this.options=De,this._$Cp=(Re=De?.isConnected)===null||Re===void 0||Re}get _$AU(){var J,Se;return(Se=(J=this._$AM)===null||J===void 0?void 0:J._$AU)!==null&&Se!==void 0?Se:this._$Cp}get parentNode(){let J=this._$AA.parentNode;const Se=this._$AM;return Se!==void 0&&J?.nodeType===11&&(J=Se.parentNode),J}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(J){J=L(this,J,arguments.length>1&&arguments[1]!==void 0?arguments[1]:this),I(J)?J===ne||J==null||J===""?(this._$AH!==ne&&this._$AR(),this._$AH=ne):J!==this._$AH&&J!==p&&this._(J):J._$litType$!==void 0?this.g(J):J.nodeType!==void 0?this.$(J):B(J)?this.T(J):this._(J)}k(J){return this._$AA.parentNode.insertBefore(J,this._$AB)}$(J){this._$AH!==J&&(this._$AR(),this._$AH=this.k(J))}_(J){this._$AH!==ne&&I(this._$AH)?this._$AA.nextSibling.data=J:this.$(P.createTextNode(J)),this._$AH=J}g(J){var Se;const xe=J.values,De=J._$litType$,Re=typeof De=="number"?this._$AC(J):(De.el===void 0&&(De.el=Z.createElement(ee(De.h,De.h[0]),this.options)),De);if(((Se=this._$AH)===null||Se===void 0?void 0:Se._$AD)===Re)this._$AH.v(xe);else{const Te=new pe(Re,this),ot=Te.u(this.options);Te.v(xe),this.$(ot),this._$AH=Te}}_$AC(J){let Se=de.get(J.strings);return Se===void 0&&de.set(J.strings,Se=new Z(J)),Se}T(J){R(this._$AH)||(this._$AH=[],this._$AR());const Se=this._$AH;let xe,De=0;for(const Re of J)De===Se.length?Se.push(xe=new Ie(this.k(O()),this.k(O()),this,this.options)):xe=Se[De],xe._$AI(Re),De++;De<Se.length&&(this._$AR(xe&&xe._$AB.nextSibling,De),Se.length=De)}_$AR(){let J=arguments.length>0&&arguments[0]!==void 0?arguments[0]:this._$AA.nextSibling,Se=arguments.length>1?arguments[1]:void 0;var xe;for((xe=this._$AP)===null||xe===void 0||xe.call(this,!1,!0,Se);J&&J!==this._$AB;){const De=J.nextSibling;J.remove(),J=De}}setConnected(J){var Se;this._$AM===void 0&&(this._$Cp=J,(Se=this._$AP)===null||Se===void 0||Se.call(this,J))}}class je{constructor(J,Se,xe,De,Re){this.type=1,this._$AH=ne,this._$AN=void 0,this.element=J,this.name=Se,this._$AM=De,this.options=Re,xe.length>2||xe[0]!==""||xe[1]!==""?(this._$AH=Array(xe.length-1).fill(new String),this.strings=xe):this._$AH=ne}get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}_$AI(J){let Se=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this,xe=arguments.length>2?arguments[2]:void 0,De=arguments.length>3?arguments[3]:void 0;const Re=this.strings;let Te=!1;if(Re===void 0)J=L(this,J,Se,0),Te=!I(J)||J!==this._$AH&&J!==p,Te&&(this._$AH=J);else{const ot=J;let et,ze;for(J=Re[0],et=0;et<Re.length-1;et++)ze=L(this,ot[xe+et],Se,et),ze===p&&(ze=this._$AH[et]),Te||(Te=!I(ze)||ze!==this._$AH[et]),ze===ne?J=ne:J!==ne&&(J+=(ze??"")+Re[et+1]),this._$AH[et]=ze}Te&&!De&&this.j(J)}j(J){J===ne?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,J??"")}}class tt extends je{constructor(){super(...arguments),this.type=3}j(J){this.element[this.name]=J===ne?void 0:J}}const Ve=u?u.emptyScript:"";class ve extends je{constructor(){super(...arguments),this.type=4}j(J){J&&J!==ne?this.element.setAttribute(this.name,Ve):this.element.removeAttribute(this.name)}}class Ye extends je{constructor(J,Se,xe,De,Re){super(J,Se,xe,De,Re),this.type=5}_$AI(J){var Se;if((J=(Se=L(this,J,arguments.length>1&&arguments[1]!==void 0?arguments[1]:this,0))!==null&&Se!==void 0?Se:ne)===p)return;const xe=this._$AH,De=J===ne&&xe!==ne||J.capture!==xe.capture||J.once!==xe.once||J.passive!==xe.passive,Re=J!==ne&&(xe===ne||De);De&&this.element.removeEventListener(this.name,this,xe),Re&&this.element.addEventListener(this.name,this,J),this._$AH=J}handleEvent(J){var Se,xe;typeof this._$AH=="function"?this._$AH.call((xe=(Se=this.options)===null||Se===void 0?void 0:Se.host)!==null&&xe!==void 0?xe:this.element,J):this._$AH.handleEvent(J)}}class kt{constructor(J,Se,xe){this.element=J,this.type=6,this._$AN=void 0,this._$AM=Se,this.options=xe}get _$AU(){return this._$AM._$AU}_$AI(J){L(this,J)}}const nt={O:v,P:b,A:w,C:1,M:U,L:pe,R:B,D:L,I:Ie,V:je,H:ve,N:Ye,U:tt,F:kt},Pt=l.litHtmlPolyfillSupport;Pt?.(Z,Ie),((n=l.litHtmlVersions)!==null&&n!==void 0?n:l.litHtmlVersions=[]).push("2.8.0"),e.d(t,["XX",0,(Be,J,Se)=>{var xe,De;const Re=(xe=Se?.renderBefore)!==null&&xe!==void 0?xe:J;let Te=Re._$litPart$;if(Te===void 0){const ot=(De=Se?.renderBefore)!==null&&De!==void 0?De:null;Re._$litPart$=Te=new Ie(J.insertBefore(O(),ot),ot,void 0,Se??{})}return Te._$AI(Be),Te},"c0",0,p,"ge",0,nt,"qy",0,ge,"s6",0,ne])},7921:(r,t,e)=>{e.d(t,{EM:()=>n,MZ:()=>b,P:()=>W,wk:()=>O});const n=F=>$=>typeof $=="function"?((N,V)=>(customElements.define(N,V),V))(F,$):((N,V)=>({kind:V.kind,elements:V.elements,finisher(G){customElements.define(N,G)}}))(F,$);function i(F,$){var N=Object.keys(F);if(Object.getOwnPropertySymbols){var V=Object.getOwnPropertySymbols(F);$&&(V=V.filter(function(G){return Object.getOwnPropertyDescriptor(F,G).enumerable})),N.push.apply(N,V)}return N}function l(F){for(var $=1;$<arguments.length;$++){var N=arguments[$]!=null?arguments[$]:{};$%2?i(Object(N),!0).forEach(function(V){u(F,V,N[V])}):Object.getOwnPropertyDescriptors?Object.defineProperties(F,Object.getOwnPropertyDescriptors(N)):i(Object(N)).forEach(function(V){Object.defineProperty(F,V,Object.getOwnPropertyDescriptor(N,V))})}return F}function u(F,$,N){return($=(function(V){var G=(function(ce){if(typeof ce!="object"||!ce)return ce;var ge;if(typeof Symbol<"u"&&(ge=ce[Symbol.toPrimitive])!==void 0){var p=ge.call(ce,"string");if(typeof p!="object")return p;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(ce)})(V);return typeof G=="symbol"?G:G+""})($))in F?Object.defineProperty(F,$,{value:N,enumerable:!0,configurable:!0,writable:!0}):F[$]=N,F}e(9463);const h=(F,$)=>$.kind==="method"&&$.descriptor&&!("value"in $.descriptor)?l(l({},$),{},{finisher(N){N.createProperty($.key,F)}}):{kind:"field",key:Symbol(),placement:"own",descriptor:{},originalKey:$.key,initializer(){typeof $.initializer=="function"&&(this[$.key]=$.initializer.call(this))},finisher(N){N.createProperty($.key,F)}},v=(F,$,N)=>{$.constructor.createProperty(N,F)};function b(F){return($,N)=>N!==void 0?v(F,$,N):h(F,$)}function w(F,$){var N=Object.keys(F);if(Object.getOwnPropertySymbols){var V=Object.getOwnPropertySymbols(F);$&&(V=V.filter(function(G){return Object.getOwnPropertyDescriptor(F,G).enumerable})),N.push.apply(N,V)}return N}function x(F){for(var $=1;$<arguments.length;$++){var N=arguments[$]!=null?arguments[$]:{};$%2?w(Object(N),!0).forEach(function(V){P(F,V,N[V])}):Object.getOwnPropertyDescriptors?Object.defineProperties(F,Object.getOwnPropertyDescriptors(N)):w(Object(N)).forEach(function(V){Object.defineProperty(F,V,Object.getOwnPropertyDescriptor(N,V))})}return F}function P(F,$,N){return($=(function(V){var G=(function(ce){if(typeof ce!="object"||!ce)return ce;var ge;if(typeof Symbol<"u"&&(ge=ce[Symbol.toPrimitive])!==void 0){var p=ge.call(ce,"string");if(typeof p!="object")return p;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(ce)})(V);return typeof G=="symbol"?G:G+""})($))in F?Object.defineProperty(F,$,{value:N,enumerable:!0,configurable:!0,writable:!0}):F[$]=N,F}function O(F){return b(x(x({},F),{},{state:!0}))}function I(F,$){var N=Object.keys(F);if(Object.getOwnPropertySymbols){var V=Object.getOwnPropertySymbols(F);$&&(V=V.filter(function(G){return Object.getOwnPropertyDescriptor(F,G).enumerable})),N.push.apply(N,V)}return N}function R(F){for(var $=1;$<arguments.length;$++){var N=arguments[$]!=null?arguments[$]:{};$%2?I(Object(N),!0).forEach(function(V){B(F,V,N[V])}):Object.getOwnPropertyDescriptors?Object.defineProperties(F,Object.getOwnPropertyDescriptors(N)):I(Object(N)).forEach(function(V){Object.defineProperty(F,V,Object.getOwnPropertyDescriptor(N,V))})}return F}function B(F,$,N){return($=(function(V){var G=(function(ce){if(typeof ce!="object"||!ce)return ce;var ge;if(typeof Symbol<"u"&&(ge=ce[Symbol.toPrimitive])!==void 0){var p=ge.call(ce,"string");if(typeof p!="object")return p;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(ce)})(V);return typeof G=="symbol"?G:G+""})($))in F?Object.defineProperty(F,$,{value:N,enumerable:!0,configurable:!0,writable:!0}):F[$]=N,F}const z=F=>{let $=F.finisher,N=F.descriptor;return(V,G)=>{var ce;if(G===void 0){const ge=(ce=V.originalKey)!==null&&ce!==void 0?ce:V.key,p=N!=null?{kind:"method",placement:"prototype",key:ge,descriptor:N(V.key)}:R(R({},V),{},{key:ge});return $!=null&&(p.finisher=function(ne){$(ne,ge)}),p}{const ge=V.constructor;N!==void 0&&Object.defineProperty(V,G,N(G)),$?.(ge,G)}}};function W(F,$){return z({descriptor:N=>{const V={get(){var G,ce;return(ce=(G=this.renderRoot)===null||G===void 0?void 0:G.querySelector(F))!==null&&ce!==void 0?ce:null},enumerable:!0,configurable:!0};if($){const G=typeof N=="symbol"?Symbol():"__"+N;V.get=function(){var ce,ge;return this[G]===void 0&&(this[G]=(ge=(ce=this.renderRoot)===null||ce===void 0?void 0:ce.querySelector(F))!==null&&ge!==void 0?ge:null),this[G]}}return V}})}var K;e(3362),(K=window.HTMLSlotElement)===null||K===void 0||K.prototype.assignedElements},6248:(r,t,e)=>{e.d(t,{J:()=>i});var n=e(9541);const i=l=>l??n.s6},6106:(r,t,e)=>{e.d(t,{W:()=>v}),e(9463),e(4423),e(3792),e(2712),e(7495),e(5440),e(2953);var n=e(9541),i=e(3663);function l(b,w){(w==null||w>b.length)&&(w=b.length);for(var x=0,P=Array(w);x<w;x++)P[x]=b[x];return P}const u="important",h=" !"+u,v=(0,i.u$)(class extends i.WL{constructor(b){var w;if(super(b),b.type!==i.OA.ATTRIBUTE||b.name!=="style"||((w=b.strings)===null||w===void 0?void 0:w.length)>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(b){return Object.keys(b).reduce((w,x)=>{const P=b[x];return P==null?w:w+"".concat(x=x.includes("-")?x:x.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase(),":").concat(P,";")},"")}update(b,w){let x=(function(O,I){return(function(R,B){var z=R==null?null:typeof Symbol<"u"&&R[Symbol.iterator]||R["@@iterator"];if(Array.isArray(R)&&(z==null||z===(typeof Symbol<"u"&&[][Symbol.iterator])||z===[]["@@iterator"]))return R;if(z!=null){var W,K,F,$,N=[],V=!0,G=!1;try{if(F=(z=z.call(R)).next,B!==0)for(;!(V=(W=F.call(z)).done)&&(N.push(W.value),N.length!==B);V=!0);}catch(ce){G=!0,K=ce}finally{try{if(!V&&z.return!=null&&($=z.return(),Object($)!==$))return}finally{if(G)throw K}}return N}})(O,I)||(function(R,B){if(R){if(typeof R=="string")return l(R,B);var z={}.toString.call(R).slice(8,-1);return z==="Object"&&R.constructor&&(z=R.constructor.name),z==="Map"||z==="Set"?Array.from(R):z==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(z)?l(R,B):void 0}})(O,I)||(function(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)})()})(w,1)[0];const P=b.element.style;if(this.ht===void 0){this.ht=new Set;for(const O in x)this.ht.add(O);return this.render(x)}this.ht.forEach(O=>{x[O]==null&&(this.ht.delete(O),O.includes("-")?P.removeProperty(O):P[O]="")});for(const O in x){const I=x[O];if(I!=null){this.ht.add(O);const R=typeof I=="string"&&I.endsWith(h);O.includes("-")||R?P.setProperty(O,R?I.slice(0,-11):I,R?u:""):P[O]=I}}return n.c0}})},7597:(r,t,e)=>{e.d(t,{WF:()=>de,AH:()=>O,qy:()=>ne.qy,s6:()=>ne.s6,XX:()=>ne.XX});var n=()=>e(6518),i=e.cw(()=>{var ee=n(),U=e(259),Z=e(8981),L=e(6198),pe=e(1291),Ie=e(1469);ee({target:"Array",proto:!0},{flat:function(){var je=arguments.length?arguments[0]:void 0,tt=Z(this),Ve=L(tt),ve=je===void 0?1:pe(je),Ye=Ie(tt,0);return U(Ye,tt,tt,Ve,0,ve),Ye}})}),l=e.cw(()=>{e(6469)("flat")}),u=e.cw(()=>{var ee=n(),U=e(4576);ee({global:!0,forced:U.globalThis!==U},{globalThis:U})}),h=e.cw(()=>{u()});e(9463),i(),e(3792),e(4490),l(),e(3362),e(2953),e(2712),e(7495);const v=window,b=v.ShadowRoot&&(v.ShadyCSS===void 0||v.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,w=Symbol(),x=new WeakMap;class P{constructor(U,Z,L){if(this._$cssResult$=!0,L!==w)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=U,this.t=Z}get styleSheet(){let U=this.o;const Z=this.t;if(b&&U===void 0){const L=Z!==void 0&&Z.length===1;L&&(U=x.get(Z)),U===void 0&&((this.o=U=new CSSStyleSheet).replaceSync(this.cssText),L&&x.set(Z,U))}return U}toString(){return this.cssText}}const O=function(ee){for(var U=arguments.length,Z=new Array(U>1?U-1:0),L=1;L<U;L++)Z[L-1]=arguments[L];const pe=ee.length===1?ee[0]:Z.reduce((Ie,je,tt)=>Ie+(Ve=>{if(Ve._$cssResult$===!0)return Ve.cssText;if(typeof Ve=="number")return Ve;throw Error("Value passed to 'css' function must be a 'css' function result: "+Ve+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(je)+ee[tt+1],ee[0]);return new P(pe,ee,w)},I=(ee,U)=>{b?ee.adoptedStyleSheets=U.map(Z=>Z instanceof CSSStyleSheet?Z:Z.styleSheet):U.forEach(Z=>{const L=document.createElement("style"),pe=v.litNonce;pe!==void 0&&L.setAttribute("nonce",pe),L.textContent=Z.cssText,ee.appendChild(L)})},R=b?ee=>ee:ee=>ee instanceof CSSStyleSheet?(U=>{let Z="";for(const L of U.cssRules)Z+=L.cssText;return(L=>new P(typeof L=="string"?L:L+"",void 0,w))(Z)})(ee):ee;var B;const z=window,W=z.trustedTypes,K=W?W.emptyScript:"",F=z.reactiveElementPolyfillSupport,$={toAttribute(ee,U){switch(U){case Boolean:ee=ee?K:null;break;case Object:case Array:ee=ee==null?ee:JSON.stringify(ee)}return ee},fromAttribute(ee,U){let Z=ee;switch(U){case Boolean:Z=ee!==null;break;case Number:Z=ee===null?null:Number(ee);break;case Object:case Array:try{Z=JSON.parse(ee)}catch{Z=null}}return Z}},N=(ee,U)=>U!==ee&&(U==U||ee==ee),V={attribute:!0,type:String,converter:$,reflect:!1,hasChanged:N},G="finalized";class ce extends HTMLElement{constructor(){super(),this._$Ei=new Map,this.isUpdatePending=!1,this.hasUpdated=!1,this._$El=null,this._$Eu()}static addInitializer(U){var Z;this.finalize(),((Z=this.h)!==null&&Z!==void 0?Z:this.h=[]).push(U)}static get observedAttributes(){this.finalize();const U=[];return this.elementProperties.forEach((Z,L)=>{const pe=this._$Ep(L,Z);pe!==void 0&&(this._$Ev.set(pe,L),U.push(pe))}),U}static createProperty(U){let Z=arguments.length>1&&arguments[1]!==void 0?arguments[1]:V;if(Z.state&&(Z.attribute=!1),this.finalize(),this.elementProperties.set(U,Z),!Z.noAccessor&&!this.prototype.hasOwnProperty(U)){const L=typeof U=="symbol"?Symbol():"__"+U,pe=this.getPropertyDescriptor(U,L,Z);pe!==void 0&&Object.defineProperty(this.prototype,U,pe)}}static getPropertyDescriptor(U,Z,L){return{get(){return this[Z]},set(pe){const Ie=this[U];this[Z]=pe,this.requestUpdate(U,Ie,L)},configurable:!0,enumerable:!0}}static getPropertyOptions(U){return this.elementProperties.get(U)||V}static finalize(){if(this.hasOwnProperty(G))return!1;this[G]=!0;const U=Object.getPrototypeOf(this);if(U.finalize(),U.h!==void 0&&(this.h=[...U.h]),this.elementProperties=new Map(U.elementProperties),this._$Ev=new Map,this.hasOwnProperty("properties")){const Z=this.properties,L=[...Object.getOwnPropertyNames(Z),...Object.getOwnPropertySymbols(Z)];for(const pe of L)this.createProperty(pe,Z[pe])}return this.elementStyles=this.finalizeStyles(this.styles),!0}static finalizeStyles(U){const Z=[];if(Array.isArray(U)){const L=new Set(U.flat(1/0).reverse());for(const pe of L)Z.unshift(R(pe))}else U!==void 0&&Z.push(R(U));return Z}static _$Ep(U,Z){const L=Z.attribute;return L===!1?void 0:typeof L=="string"?L:typeof U=="string"?U.toLowerCase():void 0}_$Eu(){var U;this._$E_=new Promise(Z=>this.enableUpdating=Z),this._$AL=new Map,this._$Eg(),this.requestUpdate(),(U=this.constructor.h)===null||U===void 0||U.forEach(Z=>Z(this))}addController(U){var Z,L;((Z=this._$ES)!==null&&Z!==void 0?Z:this._$ES=[]).push(U),this.renderRoot!==void 0&&this.isConnected&&((L=U.hostConnected)===null||L===void 0||L.call(U))}removeController(U){var Z;(Z=this._$ES)===null||Z===void 0||Z.splice(this._$ES.indexOf(U)>>>0,1)}_$Eg(){this.constructor.elementProperties.forEach((U,Z)=>{this.hasOwnProperty(Z)&&(this._$Ei.set(Z,this[Z]),delete this[Z])})}createRenderRoot(){var U;const Z=(U=this.shadowRoot)!==null&&U!==void 0?U:this.attachShadow(this.constructor.shadowRootOptions);return I(Z,this.constructor.elementStyles),Z}connectedCallback(){var U;this.renderRoot===void 0&&(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(U=this._$ES)===null||U===void 0||U.forEach(Z=>{var L;return(L=Z.hostConnected)===null||L===void 0?void 0:L.call(Z)})}enableUpdating(U){}disconnectedCallback(){var U;(U=this._$ES)===null||U===void 0||U.forEach(Z=>{var L;return(L=Z.hostDisconnected)===null||L===void 0?void 0:L.call(Z)})}attributeChangedCallback(U,Z,L){this._$AK(U,L)}_$EO(U,Z){let L=arguments.length>2&&arguments[2]!==void 0?arguments[2]:V;var pe;const Ie=this.constructor._$Ep(U,L);if(Ie!==void 0&&L.reflect===!0){const je=(((pe=L.converter)===null||pe===void 0?void 0:pe.toAttribute)!==void 0?L.converter:$).toAttribute(Z,L.type);this._$El=U,je==null?this.removeAttribute(Ie):this.setAttribute(Ie,je),this._$El=null}}_$AK(U,Z){var L;const pe=this.constructor,Ie=pe._$Ev.get(U);if(Ie!==void 0&&this._$El!==Ie){const je=pe.getPropertyOptions(Ie),tt=typeof je.converter=="function"?{fromAttribute:je.converter}:((L=je.converter)===null||L===void 0?void 0:L.fromAttribute)!==void 0?je.converter:$;this._$El=Ie,this[Ie]=tt.fromAttribute(Z,je.type),this._$El=null}}requestUpdate(U,Z,L){let pe=!0;U!==void 0&&(((L=L||this.constructor.getPropertyOptions(U)).hasChanged||N)(this[U],Z)?(this._$AL.has(U)||this._$AL.set(U,Z),L.reflect===!0&&this._$El!==U&&(this._$EC===void 0&&(this._$EC=new Map),this._$EC.set(U,L))):pe=!1),!this.isUpdatePending&&pe&&(this._$E_=this._$Ej())}async _$Ej(){this.isUpdatePending=!0;try{await this._$E_}catch(Z){Promise.reject(Z)}const U=this.scheduleUpdate();return U!=null&&await U,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var U;if(!this.isUpdatePending)return;this.hasUpdated,this._$Ei&&(this._$Ei.forEach((pe,Ie)=>this[Ie]=pe),this._$Ei=void 0);let Z=!1;const L=this._$AL;try{Z=this.shouldUpdate(L),Z?(this.willUpdate(L),(U=this._$ES)===null||U===void 0||U.forEach(pe=>{var Ie;return(Ie=pe.hostUpdate)===null||Ie===void 0?void 0:Ie.call(pe)}),this.update(L)):this._$Ek()}catch(pe){throw Z=!1,this._$Ek(),pe}Z&&this._$AE(L)}willUpdate(U){}_$AE(U){var Z;(Z=this._$ES)===null||Z===void 0||Z.forEach(L=>{var pe;return(pe=L.hostUpdated)===null||pe===void 0?void 0:pe.call(L)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(U)),this.updated(U)}_$Ek(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$E_}shouldUpdate(U){return!0}update(U){this._$EC!==void 0&&(this._$EC.forEach((Z,L)=>this._$EO(L,this[L],Z)),this._$EC=void 0),this._$Ek()}updated(U){}firstUpdated(U){}}ce[G]=!0,ce.elementProperties=new Map,ce.elementStyles=[],ce.shadowRootOptions={mode:"open"},F?.({ReactiveElement:ce}),((B=z.reactiveElementVersions)!==null&&B!==void 0?B:z.reactiveElementVersions=[]).push("1.6.3");var ge,p,ne=e(9541);h();class de extends ce{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var U,Z;const L=super.createRenderRoot();return(U=(Z=this.renderOptions).renderBefore)!==null&&U!==void 0||(Z.renderBefore=L.firstChild),L}update(U){const Z=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(U),this._$Do=(0,ne.XX)(Z,this.renderRoot,this.renderOptions)}connectedCallback(){var U;super.connectedCallback(),(U=this._$Do)===null||U===void 0||U.setConnected(!0)}disconnectedCallback(){var U;super.disconnectedCallback(),(U=this._$Do)===null||U===void 0||U.setConnected(!1)}render(){return ne.c0}}de.finalized=!0,de._$litElement$=!0,(ge=globalThis.litElementHydrateSupport)===null||ge===void 0||ge.call(globalThis,{LitElement:de});const se=globalThis.litElementPolyfillSupport;se?.({LitElement:de}),((p=globalThis.litElementVersions)!==null&&p!==void 0?p:globalThis.litElementVersions=[]).push("3.3.3")},1391:(r,t,e)=>{e.d(t,{KL:()=>w,LN:()=>h,Ql:()=>v}),e(9463),e(3792),e(2712),e(3362),e(7495),e(2953);var n=e(9880),i=e(1669);function l(x,P){return(function(O,I){var R=O==null?null:typeof Symbol<"u"&&O[Symbol.iterator]||O["@@iterator"];if(Array.isArray(O)&&(R==null||R===(typeof Symbol<"u"&&[][Symbol.iterator])||R===[]["@@iterator"]))return O;if(R!=null){var B,z,W,K,F=[],$=!0,N=!1;try{if(W=(R=R.call(O)).next,I!==0)for(;!($=(B=W.call(R)).done)&&(F.push(B.value),F.length!==I);$=!0);}catch(V){N=!0,z=V}finally{try{if(!$&&R.return!=null&&(K=R.return(),Object(K)!==K))return}finally{if(N)throw z}}return F}})(x,P)||(function(O,I){if(O){if(typeof O=="string")return u(O,I);var R={}.toString.call(O).slice(8,-1);return R==="Object"&&O.constructor&&(R=O.constructor.name),R==="Map"||R==="Set"?Array.from(O):R==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(R)?u(O,I):void 0}})(x,P)||(function(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)})()}function u(x,P){(P==null||P>x.length)&&(P=x.length);for(var O=0,I=Array(P);O<P;O++)I[O]=x[O];return I}class h{constructor(P,O){let I=O.isProtected,R=O.imageCache;this.page=P,this.imageCache=R,this.$container=i("<div />",{class:"BRpagecontainer ".concat(P?"pagediv".concat(P.index):"BRemptypage"),css:{position:"absolute"}}).attr("data-side",P?.pageSide).attr("data-index",P?.index).attr("data-page-num",P?.getPageNum()),I&&(this.$container.append(i('<div class="BRscreen" />')),this.$container.addClass("protected")),this.$img=null}update(P){var O;let I=P.dimensions,R=I===void 0?null:I,B=P.reduce,z=B===void 0?null:B;if(R&&this.$container.css(R),z==null||!this.page)return;const W=this.imageCache.getFinalReduce(this.page.index,z),K=this.page.getURI(W,0),F=this.imageCache.imageLoaded(this.page.index,W),$=this.imageCache.getBestLoadedReduce(this.page.index,z);if(((O=this.$img)===null||O===void 0?void 0:O.data("src"))==K)return this;let N=this.$img;if(this.$img=this.imageCache.image(this.page.index,W),N?this.$img.insertAfter(N):this.$img.prependTo(this.$container),F||this.$container.addClass("BRpageloading"),!F&&$){const V=this.page.getURI($,0);N?N.data("src")==V||this.imageCache.image(this.page.index,$,N[0]):(N=this.imageCache.image(this.page.index,$),N.prependTo(this.$container))}return this.$img.one("load",async V=>{var G;this.$container.removeClass("BRpageloading"),await(0,n.yy)(100),(G=N)===null||G===void 0||G.remove()}),this}}function v(x,P){const O=document.createElement("div");return O.style.width="".concat(x.width,"px"),O.style.height="".concat(x.height,"px"),O.setAttribute("class","BRPageLayer ".concat(P)),O}function b(x){let P=x.l,O=x.r,I=x.b,R=x.t;const B=document.createElementNS("http://www.w3.org/2000/svg","rect");return B.setAttribute("x",P.toString()),B.setAttribute("y",R.toString()),B.setAttribute("width",(O-P).toString()),B.setAttribute("height",(I-R).toString()),B.setAttribute("rx","4"),B.setAttribute("ry","4"),B}function w(x,P,O,I){let R=arguments.length>4&&arguments[4]!==void 0?arguments[4]:null;const B=I.querySelector(".".concat(x)),z=B||(function(K,F){const $=document.createElementNS("http://www.w3.org/2000/svg","svg");return $.setAttribute("xmlns","http://www.w3.org/2000/svg"),$.setAttribute("viewBox","0 0 ".concat(K.width," ").concat(K.height)),$.setAttribute("class","BRPageLayer ".concat(F)),$.setAttribute("preserveAspectRatio","none"),$})(O,x);if(!B){const K=I.querySelector(".BRpageimage");K?i(z).insertAfter(K):i(z).prependTo(I)}for(const K of P.entries()){var W=l(K,2);const F=W[0],$=b(W[1]);R&&$.setAttribute("class",R[F]),z.appendChild($)}}},5312:(r,t,e)=>{e.d(t,["q",0,{fragmentChange:"fragmentChange",pageChanged:"pageChanged",beforePageChanged:"beforePageChanged",PostInit:"PostInit",PluginInit:"PluginInit",stop:"stop",resize:"resize",userAction:"userAction",fullscreenToggled:"fullscreenToggled",zoomOut:"zoomOut",zoomIn:"zoomIn","1PageViewSelected":"1PageViewSelected","2PageViewSelected":"2PageViewSelected","3PageViewSelected":"3PageViewSelected"}])},9880:(r,t,e)=>{function n(ne){ne.bind("mousedown",()=>!1),ne[0].onselectstart=()=>!1}function i(ne,de,se){return Math.min(Math.max(ne,de),se)}function l(ne,de){return ne/de*100+"%"}function u(ne,de){return!de.includes(ne)}function h(){let ne=arguments.length>0&&arguments[0]!==void 0?arguments[0]:document,de=!(arguments.length>1&&arguments[1]!==void 0)||arguments[1];const se=ne.activeElement;return de&&se!=null&&se.shadowRoot?h(se.shadowRoot,!0):se}function v(){const ne=h(arguments.length>0&&arguments[0]!==void 0?arguments[0]:document);return ne?.tagName=="INPUT"||ne?.tagName=="TEXTAREA"}function b(ne){const de=ne.contentWindow||ne.contentDocument;return de.document||de}function w(ne){return ne.replace(/&/g,"&amp;").replace(/>/g,"&gt;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}function x(ne){return decodeURIComponent(ne).replace(/\+/g," ")}function P(ne){return encodeURIComponent(ne).replace(/%20/g,"+")}function O(ne,de,se){let ee;return function(){const U=this,Z=arguments,L=se&&!ee;clearTimeout(ee),ee=setTimeout(()=>{ee=null,se||ne.apply(U,Z)},de),L&&ne.apply(U,Z)}}function I(ne,de,se){let ee,U;return de||(de=250),se&&(ee=+new Date),function(){const Z=this,L=+new Date,pe=arguments;ee&&L<ee+de?(clearTimeout(U),U=setTimeout(()=>{ee=L,ne.apply(Z,pe)},de)):(ee=L,ne.apply(Z,pe))}}function R(ne){if(typeof ne.CustomEvent=="function")return!1;ne.CustomEvent=B}function B(ne){let de=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},se=de.bubbles,ee=se!==void 0&&se,U=de.cancelable,Z=U!==void 0&&U,L=de.detail,pe=L===void 0?null:L;const Ie=document.createEvent("CustomEvent");return Ie.initCustomEvent(ne,ee,Z,pe),Ie}function z(){const ne=document.createElement("div");ne.style.width="1in",document.body.appendChild(ne);const de=ne.offsetWidth;document.body.removeChild(ne);const se=1.25*de;return se==0?100:se}function W(ne){return ne.reduce((de,se)=>de+se,0)}function K(ne){const de=[];for(const se of ne)de.push(se);return de}function F(ne,de){return ne.length==de.length&&ne.every((se,ee)=>se==de[ee])}function $(ne,de){return ne&&de&&!F(ne,de)}async function N(ne){return new Promise(de=>setTimeout(de,ne))}async function V(ne){let de=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},se=de.step,ee=se===void 0?50:se,U=de.timeout,Z=U===void 0?500:U,L=de.until,pe=L===void 0?Ve=>!!Ve:L,Ie=de._sleep,je=Ie===void 0?N:Ie;const tt=Date.now();for(;Date.now()-tt<Z;){const Ve=ne();if(pe(Ve))return Ve;await je(ee)}}function G(ne,de){return new Promise(se=>{const ee=U=>{ne.removeEventListener(de,ee),se(U)};ne.addEventListener(de,ee)})}function ce(ne){return ne.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function ge(ne){return ne==="slow"?600:ne==="fast"?200:parseInt(ne,10)}function p(ne,de){return ne.sort((se,ee)=>{const U=de?de(se):se,Z=de?de(ee):ee;return U<Z?-1:U>Z?1:0})}e.r(t),e.d(t,{C9:()=>b,Cq:()=>B,DT:()=>K,Fg:()=>G,Fs:()=>F,GF:()=>P,Hs:()=>R,KL:()=>u,Nl:()=>n,Nt:()=>ce,Ul:()=>p,Ve:()=>ge,Zn:()=>w,b_:()=>z,bq:()=>h,cz:()=>W,nF:()=>I,oB:()=>l,ow:()=>x,qE:()=>i,sg:()=>O,w1:()=>$,wt:()=>V,xK:()=>v,yy:()=>N}),e(4423),e(3792),e(2712),e(6910),e(3362),e(7495),e(5440),e(2953)},395:(r,t,e)=>{function n(){let v=arguments.length>0&&arguments[0]!==void 0?arguments[0]:navigator.userAgent,b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:navigator.vendor;return/chrome/i.test(v)&&/google inc/i.test(b)&&!(function(){let w=arguments.length>0&&arguments[0]!==void 0?arguments[0]:navigator.userAgent;return/chrome/i.test(w)&&/\bEdg(e|A|iOS)?\b/i.test(w)})(v)}function i(){let v=arguments.length>0&&arguments[0]!==void 0?arguments[0]:navigator.userAgent;return/firefox/i.test(v)}function l(){return"ongesturestart"in window&&navigator.maxTouchPoints>0}function u(){let v=arguments.length>0&&arguments[0]!==void 0?arguments[0]:navigator.userAgent;return/android/i.test(v)}function h(){let v=arguments.length>0&&arguments[0]!==void 0?arguments[0]:navigator.userAgent;return/SamsungBrowser/i.test(v)}e.d(t,{H8:()=>n,gm:()=>i,ij:()=>h,m0:()=>u,un:()=>l}),e(7495)},3583:(r,t,e)=>{e.d(t,{N:()=>l});var n=e(9880);function i(u,h,v,b,w,x){let P=0;switch(x){case"start":P=u-v;break;case"end":P=h-b;break;case"center":P=(u+h)/2-(v+b)/2;break;default:u<v?P=u-v:h>b&&(P=h-b)}return w+P}function l(u,h){const v=h||{},b=v.block,w=b===void 0?"start":b,x=v.inline,P=x===void 0?"nearest":x,O=v.behavior,I=O===void 0?"auto":O,R=v.scrollContainer,B=R===void 0?(function($){let N=$.parentElement;for(;N;){const V=getComputedStyle(N),G=(V.overflowY==="auto"||V.overflowY==="scroll")&&N.scrollHeight>N.clientHeight,ce=(V.overflowX==="auto"||V.overflowX==="scroll")&&N.scrollWidth>N.clientWidth;if(G||ce)return N;N=N.parentElement}return null})(u):R;if(!B)return void u.scrollIntoView({block:w,inline:P,behavior:I});const z=B.getBoundingClientRect(),W=u.getBoundingClientRect(),K=i(W.top,W.bottom,z.top,z.bottom,B.scrollTop,w),F=i(W.left,W.right,z.left,z.right,B.scrollLeft,P);B.scrollTo({top:(0,n.qE)(K,0,B.scrollHeight-B.clientHeight),left:(0,n.qE)(F,0,B.scrollWidth-B.clientWidth),behavior:I})}}};const gl={};function rt(r){const t=gl[r];if(t!==void 0)return t.exports;const e=gl[r]={id:r,exports:{}};return Fc[r].call(e.exports,e,e.exports,rt),e.exports}rt.m=Fc,rt.n=r=>{const t=r&&r.__esModule?()=>r.default:()=>r;return rt.d(t,{a:t}),t},rt.cw=r=>{var t;return()=>{if(r){var e=r;r=0,t={exports:{}},e.call(t.exports,t,t.exports)}return t.exports}},rt.d=(r,t)=>{if(Array.isArray(t))for(var e=0;e<t.length;){var n=t[e++],i=t[e++],l=i?{enumerable:!0,get:i}:{enumerable:!0,value:t[e++]};rt.o(r,n)||Object.defineProperty(r,n,l)}else for(var n in t)rt.o(t,n)&&!rt.o(r,n)&&Object.defineProperty(r,n,{enumerable:!0,get:t[n]})},rt.f={},rt.e=r=>{const t=[];return rt.f.j(r,t),Promise.all(t)},rt.g=(function(){if(typeof globalThis=="object")return globalThis;try{return this||new Function("return this")()}catch{if(typeof window=="object")return window}})(),rt.o=(r,t)=>Object.prototype.hasOwnProperty.call(r,t),rt.r=r=>{typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(r,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(r,"__esModule",{value:!0})};(()=>{const r={18:()=>$s(()=>import("./18-Bqa7Q5U_.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]),import.meta.url),985:()=>$s(()=>import("./985-DNaTgy_o.js"),[],import.meta.url),652:()=>$s(()=>import("./652-DgRWwB-A.js"),__vite__mapDeps([15,1,2]),import.meta.url)},t={119:0},e=n=>{let i=n.__webpack_esm_ids__,l=n.__webpack_esm_modules__,u=n.__webpack_esm_runtime__;var h,v,b=0;for(h in l)rt.o(l,h)&&(rt.m[h]=l[h]);for(u&&u(rt);b<i.length;b++)v=i[b],rt.o(t,v)&&t[v]&&t[v][0](),t[v]=0};rt.f.j=(n,i)=>{let l=rt.o(t,n)?t[n]:void 0;if(l!==0)if(l)i.push(l[1]);else{const u=Promise.race([r[n]().then(e,h=>{throw t[n]!==0&&(t[n]=void 0),h}),new Promise(h=>l=t[n]=[h])]);i.push(l[1]=u)}},rt.C=e})(),rt(9463),rt(3792),rt(2953),rt(7495);var me=rt(7597);rt(4423),rt(2712),rt(3362),rt(8408);const uf=JSON.parse('{"rE":"5.0.0-122-webdev-10229.0"}');var it=rt(9880),da={};rt.r(da),rt.d(da,{PolyfilledCustomEvent:()=>it.Cq,arrChanged:()=>it.w1,arrEquals:()=>it.Fs,calcScreenDPI:()=>it.b_,clamp:()=>it.qE,cssPercentage:()=>it.oB,debounce:()=>it.sg,decodeURIComponentPlus:()=>it.ow,disableSelect:()=>it.Nl,encodeURIComponentPlus:()=>it.GF,escapeHTML:()=>it.Zn,escapeRegExp:()=>it.Nt,genToArray:()=>it.DT,getActiveElement:()=>it.bq,getIFrameDocument:()=>it.C9,isInputActive:()=>it.xK,notInArray:()=>it.KL,parseAnimationSpeed:()=>it.Ve,poll:()=>it.wt,polyfillCustomEvent:()=>it.Hs,promisifyEvent:()=>it.Fg,sleep:()=>it.yy,sortBy:()=>it.Ul,sum:()=>it.cz,throttle:()=>it.nF});var cf=rt(3583),Yn=rt(5312),Zn=rt(1669);class Vs{constructor(t){this.br=t,this.$root=null,this.$nav=null,this.maxPageNum=null,this.minimumControls=["toggle_slider","viewmode"],this.maximumControls=["BRnavpos","book_left","book_right","zoom_in","zoom_out","onepg","twopg","thumb"],this.updateNavIndexThrottled=(0,it.nF)(this.updateNavIndex.bind(this),250,!1)}controlFor(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;const n=this.br.options.controls[t],i=Object.assign({},n,e);return i.visible?i.template?"<li>".concat(i.template(this.br),"</li>"):`<li>
      <button class="BRicon `.concat(i.className,'" title="').concat(i.label,`">
        <div class="icon icon-`).concat(i.iconClassName,`"></div>
        <span class="BRtooltip">`).concat(i.label,`</span>
      </button>
    </li>`):""}_renderControls(){return["toggleSlider","bookLeft","bookRight","onePage","twoPage","thumbnail","viewmode","zoomOut","zoomIn","fullScreen"].map(t=>this.controlFor(t)).join("")}_bindViewModeButton(){const t=this.br,e=t.options.controls.viewmode,n=[{mode:t.constMode1up,className:"onepg",title:"One-page view"},{mode:t.constMode2up,className:"twopg",title:"Two-page view"},{mode:t.constModeThumb,className:"thumb",title:"Thumbnail view"}].filter(u=>!e.excludedModes.includes(u.mode)),i=n.map(u=>u.mode);e.excludedModes.includes(t.mode)&&t.switchMode(i[0]);const l=i.indexOf(t.mode);for(let u=0;u<=l;u++)i.push(i.shift());n.length<2&&this.$nav.find(".".concat(e.className)).remove(),this.br.bind(Yn.q.PostInit,()=>{const u=this.$nav.find(".".concat(e.className)).off(".bindNavigationHandlers").on("click",v=>{const b=i.shift(),w=n.find(P=>P.mode===b),x=n.find(P=>P.mode===i[0]);i.push(b),t.viewModeOrder=i,this.updateViewModeButton(Zn(v.currentTarget),x.className,x.title),t.switchMode(w.mode)}),h=n.find(v=>v.mode===i[0]);this.updateViewModeButton(u,h.className,h.title)})}bindControlClickHandlers(){const t=this.$nav.find(".BRicon"),e={toggle_slider:()=>{this.br.toggleSlider()},book_left:this.br.left.bind(this.br),book_right:this.br.right.bind(this.br),book_top:this.br.first.bind(this.br),book_bottom:this.br.last.bind(this.br),book_leftmost:this.br.leftmost.bind(this.br),book_rightmost:this.br.rightmost.bind(this.br),onepg:()=>{this.br.switchMode("1up")},thumb:()=>{this.br.switchMode("thumb")},twopg:()=>{this.br.switchMode("2up")},zoom_in:()=>{this.br.trigger(Yn.q.stop),this.br.zoom(1),this.br.trigger(Yn.q.zoomIn)},zoom_out:()=>{this.br.trigger(Yn.q.stop),this.br.zoom(-1),this.br.trigger(Yn.q.zoomOut)},full:()=>{if(this.br.ui=="embed"){const n=this.br.$(".BRembedreturn a").attr("href");window.open(n)}else this.br.toggleFullscreen()}};this.$nav.find("nav.BRcontrols li button").on("click",()=>{this.br.trigger(Yn.q.userAction)});for(const n in e)t.filter(".".concat(n)).on("click.bindNavigationHandlers",()=>(e[n](),!1))}updateViewModeButton(t,e,n){t.attr("title",n).find(".icon").removeClass().addClass("icon icon-".concat(e)).end().find(".BRtooltip").text(n)}switchNavbarControls(){this.$root&&this.br.options.bookType!=="linerNotes"&&(this.br.refs.$brContainer.prop("clientWidth")<640?this.showMobileControls():this.showDesktopControls())}showMobileControls(){this.minimumControls.forEach(t=>{this.$root.find(".BRnavMain .controls .".concat(t)).removeClass("hide")}),this.maximumControls.forEach(t=>{this.$root.find(".BRnavMain .controls .".concat(t)).addClass("hide")}),this.$root.find(".BRnavMobile").removeClass("hide")}showDesktopControls(){this.maximumControls.forEach(t=>{this.$root.find(".BRnavMain .controls .".concat(t)).removeClass("hide")}),this.minimumControls.forEach(t=>{this.$root.find(".BRnavMain .controls .".concat(t)).addClass("hide")}),this.$root.find(".BRnavMobile").addClass("hide")}init(){const t=this.br,e=t.options.navbarTitle,n=t.pageProgression==="rl",i=n?"book_flip_next":"book_flip_prev",l=n?"book_flip_prev":"book_flip_next";this.br.options.controls.bookLeft.className="book_left ".concat(i),this.br.options.controls.bookRight.className="book_right ".concat(l),t.refs.$BRfooter=this.$root=Zn('<div class="BRfooter"></div>'),t.refs.$BRnav=this.$nav=Zn(`<div class="BRnav BRnavMobile docked">
          `.concat(e?'<div class="BRnavTitle">'.concat(e,"</div>"):"",`
          <nav class="BRcontrols">
            <ul class="controls">
              <li class="scrubber">
                <div class="BRnavpos">
                  <div class="BRpager"></div>
                  <div class="BRnavline"></div>
                </div>
              </li>
              `).concat(this.controlFor("bookLeft",{visible:!0}),`
              `).concat(this.controlFor("bookRight",{visible:!0}),`
            </ul>
          </nav>
        </div>
        <div class="BRnav BRnavMain">
          `).concat(e?'<div class="BRnavTitle">'.concat(e,"</div>"):"",`
          <nav class="BRcontrols">
            <ul class="controls">
              <li class="scrubber">
                <p>
                  <span class="BRcurrentpage"></span>
                </p>
                <div class="BRnavpos hide">
                  <div class="BRpager"></div>
                  <div class="BRnavline"></div>
                </div>
              </li>
              `).concat(this._renderControls(),`
            </ul>
          </nav>
        </div>`)),this.$root.append(this.$nav),t.refs.$br.append(this.$root),this.br.on(Yn.q.beforePageChanged,(h,v)=>{v.ariaLive?this.$root.find(".BRcurrentpage").attr("role","status"):this.$root.find(".BRcurrentpage").removeAttr("role")}),this.br.on(Yn.q.pageChanged,(h,v)=>{let b=v.index;return this.updateNavIndexThrottled(b)}),t.options.controls.viewmode.visible&&this._bindViewModeButton(),this.updateNavPageNum(t.currentIndex());const u=this.$root.find(".BRpager").slider({animate:!0,min:0,max:Math.max(0,t.book.getNumLeafs()-1),value:t.currentIndex(),range:"min"});return u.find(".ui-slider-handle").attr({role:"slider","aria-label":"Page navigation slider","aria-valuemin":0,"aria-valuemax":Math.max(0,t.book.getNumLeafs()-1)}),u.find(".ui-slider-handle").off("keydown").on("keydown",h=>{switch(h.keyCode||h.which){case Zn.ui.keyCode.LEFT:case Zn.ui.keyCode.RIGHT:n&&(h.keyCode===Zn.ui.keyCode.LEFT?h.keyCode=Zn.ui.keyCode.RIGHT:h.keyCode=Zn.ui.keyCode.LEFT),Zn.ui.slider.prototype._handleEvents.keydown.call(Zn(h.target).parent().data("ui-slider"),h),h.stopPropagation();break;default:return}}),u.on("slide",(h,v)=>{if(this.br.mode===this.br.constMode2up){const b=v.value>t.currentIndex(),w=this.br.book.getPage(v.value);(n?w.pageSide==="L":w.pageSide==="R")&&(v.value+=b?1:-1,v.value=Math.max(0,Math.min(v.value,t.book.getNumLeafs()-1)))}this.updateNavPageNum(v.value)}),u.on("slidechange",(h,v)=>{if(Zn(h.target).data("swallowchange"))Zn(h.target).data("swallowchange",!1);else{if(this.br.mode===this.br.constMode2up){const b=v.value>t.currentIndex(),w=this.br.book.getPage(v.value);(n?w.pageSide==="L":w.pageSide==="R")&&(v.value+=b?1:-1,v.value=Math.max(0,Math.min(v.value,t.book.getNumLeafs()-1)))}this.br.jumpToIndex(v.value,{ariaLive:!1})}}),this.$nav}getNavPageNumString(t){const e=this.br,n=e.book.getPageNum(t),i=(e.book.getPageProp(t,"pageType"),e.book.getNumLeafs());if(!this.maxPageNum){let l,u=0;for(let h=0;h<i;h++)l=parseFloat(e.book.getPageNum(h)),!isNaN(l)&&l>u&&(u=l);this.maxPageNum=u}return(function(l,u,h){h[0]!="n"||(h="—");const v=Math.max(0,u-1);return"Page ".concat(h," (").concat(l,"/").concat(v,")")})(t,i,n,this.maxPageNum)}updateNavPageNum(t){this.$root.find(".BRcurrentpage").html(this.getNavPageNumString(t)),this.$root.find(".ui-slider-handle").attr({"aria-valuenow":t,"aria-valuetext":this.getNavPageNumString(t)})}updateNavIndex(t){t=t!==void 0?t:this.br.currentIndex(),this.$root.find(".BRpager").data("swallowchange",!0),this.$root.find(".BRpager").slider("value",t),this.updateNavPageNum(t)}}const Oo={defaults:null,padding:10,ui:"full",uiAutoHide:!1,thumbRowBuffer:1,thumbColumns:6,thumbMaxLoading:4,thumbPadding:10,thumbMinZoomColumns:2,thumbMaxZoomColumns:8,flipSpeed:400,showToolbar:!0,showNavbar:!0,navBarTitle:"",showLogo:!0,logoURL:"https://archive.org",imagesBaseURL:"/BookReader/images/",reduceSet:"pow2",reductionFactors:[{reduce:.25,autofit:null},{reduce:.5,autofit:null},{reduce:1,autofit:null},{reduce:2,autofit:null},{reduce:3,autofit:null},{reduce:4,autofit:null},{reduce:6,autofit:null}],onePage:{autofit:"auto"},twoPage:{coverInternalPadding:0,coverExternalPadding:0,bookSpineDivWidth:64,autofit:"auto"},onePageMinBreakpoint:800,bookTitle:"",bookUrl:null,bookUrlText:null,bookUrlTitle:null,enableBookTitleLink:!0,bookUri:null,bookLanguage:null,metadata:[],thumbnail:null,bookUrlMoreInfo:null,enableExperimentalControls:!1,el:"#BookReader",pageProgression:"lr",ppi:500,protected:!1,plugins:{annotations:{},archiveAnalytics:{},autoplay:{},chapters:{},experiments:{},iiif:{},resume:{},search:{},textSelection:{},translate:{},tts:{}},vars:{},data:[],table_of_contents:null,getNumLeafs:null,getPageWidth:null,getPageHeight:null,getPageURI:null,requestPage:r=>[],verifyTextFragment:r=>!0,renderPageURI(r,t){r.src=t},getPageSide:null,getSpreadIndices:null,getPageNum:null,getPageProp:null,leafNumToIndex:null,getEmbedCode:null,controls:{toggleSlider:{visible:!0,label:"Toggle page controls",className:"toggle_slider",iconClassName:"toggle-slider"},bookLeft:{visible:!0,label:"Flip left",className:"book_left",iconClassName:"left-arrow"},bookRight:{visible:!0,label:"Flip right",className:"book_right",iconClassName:"left-arrow hflip"},onePage:{visible:!0,label:"One-page view",className:"onepg",iconClassName:"onepg"},twoPage:{visible:!0,label:"Two-page view",className:"twopg",iconClassName:"twopg"},thumbnail:{visible:!0,label:"Thumbnail view",className:"thumb",iconClassName:"thumb"},viewmode:{visible:!0,className:"viewmode",excludedModes:[]},zoomOut:{visible:!0,label:"Zoom out",className:"zoom_out",iconClassName:"magnify"},zoomIn:{visible:!0,label:"Zoom in",className:"zoom_in",iconClassName:"magnify plus"},fullScreen:{visible:!0,label:"Go fullscreen",className:"full",iconClassName:"fullscreen"}},startFullscreen:!1,enableFSLogoShortcut:!1,autoResize:!0,useSrcSet:!1,unviewablePageURI:"./unviewable_page.png"};class df extends Error{}rt(5440);var wn=rt(1669);class ir{constructor(t){this.br=t}buildToolbarElement(){const t=this.br,e=t.showLogo?`
      <span class="BRtoolbarSection BRtoolbarSectionLogo">
        <a class="logo" href="`.concat(t.logoURL,`"></a>
      </span>`):"";t.refs.$BRtoolbar=wn(`
      <div class="BRtoolbar header">
        <div class="BRtoolbarbuttons">
          <div class="BRtoolbarLeft">
            `.concat(e,`
            <span class="BRtoolbarSection BRtoolbarSectionTitle"></span>
          </div>
          <div class="BRtoolbarRight">
            <span class="BRtoolbarSection BRtoolbarSectionInfo">
              <button class="BRpill info js-tooltip">Info</button>
              <button class="BRpill share js-tooltip">Share</button>
            </span>
          </div>
        </div>
      </div>`));const n=t.refs.$BRtoolbar.find(".BRtoolbarSectionTitle");t.bookUrl&&t.options.enableBookTitleLink?n.append(wn("<a>").attr({href:t.bookUrl,title:t.bookUrlTitle}).addClass("BRreturn").html(t.bookUrlText||t.bookTitle)):t.bookTitle&&n.append(t.bookUrlText||t.bookTitle);for(const i of Object.values(t.plugins))i._configureToolbar(t.refs.$BRtoolbar);return t.refs.$BRtoolbar}initToolbar(t,e){const n=this.br;n.refs.$br.append(this.buildToolbarElement()),n.$(".BRnavCntl").addClass("BRup"),n.$(".pause").hide(),n.refs.$BRtoolbar.append(),n.canSwitchToMode(n.constMode2up)||n.$(".two_page_mode, .play, .pause").hide(),n.canSwitchToMode(n.constModeThumb)||n.$(".thumbnail_mode").hide(),n.canSwitchToMode(n.constMode2up)||n.canSwitchToMode(n.constModeThumb)||n.$(".one_page_mode").hide(),wn('<div style="display: none;"></div>').append(wn(`
    <div class="BRfloat BRshare">
      <div class="BRfloatHead">
        Share
        <button class="floatShut" href="javascript:;" onclick="$.fn.colorbox.close();"><span class="br-colorbox-shift">Close</span></button>
      </div>
    </div>`)).append(wn(`
    <div class="BRfloat BRinfo">
      <div class="BRfloatHead">About this book
        <button class="floatShut" href="javascript:;" onclick="$.fn.colorbox.close();"><span class="br-colorbox-shift">Close</span></button>
      </div>
      <div class="BRfloatBody">
        <div class="BRfloatCover"></div>
        <div class="BRfloatMeta">
          <div class="BRfloatTitle">
            <h2><a /></h2>
          </div>
        </div>
      </div>
      <div class="BRfloatFoot">
        <a href="https://openlibrary.org/dev/docs/bookreader">About the BookReader</a>
      </div>
    </div>`)).appendTo(n.refs.$br),n.$(".BRinfo .BRfloatTitle a").attr({href:n.bookUrl}).text(n.bookTitle).addClass("title"),this.buildInfoDiv(n.$(".BRinfo")),this.buildShareDiv(n.$(".BRshare")),n.$(".share").colorbox({inline:!0,opacity:"0.5",href:n.$(".BRshare"),onLoad:()=>{n.trigger(Yn.q.stop),n.$(".BRpageviewValue").val(window.location.href)}}),n.$(".info").colorbox({inline:!0,opacity:"0.5",href:n.$(".BRinfo"),onLoad:()=>{n.trigger(Yn.q.stop)}})}buildShareDiv(t){const e=this.br,n=document.location+"",i=(n+"").replace(/#.*/,""),l=e.getEmbedCode?`
      <div class="share-embed">
        <p class="share-embed-prompt">Copy and paste one of these options to share this book elsewhere.</p>
        <form method="post" action="">
          <fieldset class="fieldset-share-pageview">
            <label for="pageview">Link to this page view</label>
            <input type="text" name="pageview" class="BRpageviewValue" value="`.concat(n,`"/>
          </fieldset>
          <fieldset class="fieldset-share-book-link">
            <label for="booklink">Link to the book</label>
            <input type="text" name="booklink" class="booklink" value="`).concat(i,`"/>
          </fieldset>
          <fieldset class="fieldset-embed">
            <label for="iframe">Embed a mini Book Reader</label>
            <fieldset class="sub">
              <label class="sub">
                <input type="radio" name="pages" value="`).concat(e.constMode1up,`" checked="checked"/>
                1 page
              </label>
              <label class="sub">
                <input type="radio" name="pages" value="`).concat(e.constMode2up,`"/>
                2 pages
              </label>
              <label class="sub">
                <input type="checkbox" name="thispage" value="thispage"/>
                Open to this page?
              </label>
            </fieldset>
            <textarea cols="30" rows="4" name="iframe" class="BRframeEmbed"></textarea>
          </fieldset>
        </form>
      </div>`):"",u=wn(`
      <div class="share-title">Share this book</div>
      <div class="share-social">
        <label class="sub open-to-this-page">
          <input class="thispage-social" type="checkbox" />
          Open to this page?
        </label>
        <div><button class="BRaction share facebook-share-button"><i class="BRicon fb" /> Facebook</button></div>
        <div><button class="BRaction share twitter-share-button"><i class="BRicon twitter" /> Twitter</button></div>
        <div><button class="BRaction share email-share-button"><i class="BRicon email" /> Email</button></div>
      </div>
      `.concat(l,`
      <div class="BRfloatFoot">
        <button class="share-finished" type="button" onclick="$.fn.colorbox.close();">Finished</button>
      </div>`));u.appendTo(t),u.find(".fieldset-embed input").on("change",h=>{const v=wn(h.target).parents("form").first(),b={};b.mode=wn(v.find(".fieldset-embed input[name=pages]:checked")).val(),v.find(".fieldset-embed input[name=thispage]").prop("checked")&&(b.page=e.book.getPageNum(e.currentIndex())),e.getEmbedCode&&v.find(".BRframeEmbed").val(e.getEmbedCode("480px","430px",b))}),u.find("input, textarea").on("focus",h=>h.target.select()),u.find(".facebook-share-button").on("click",()=>{ml("https://www.facebook.com/sharer.php?"+wn.param({u:this._getSocialShareUrl()}),600,400,"Share")}),u.find(".twitter-share-button").on("click",()=>{ml("https://twitter.com/intent/tweet?"+wn.param({url:this._getSocialShareUrl(),text:e.bookTitle}),600,400,"Share")}),u.find(".email-share-button").on("click",()=>{const h="".concat(e.bookTitle,`

`).concat(this._getSocialShareUrl());window.location.href="mailto:?subject=".concat(encodeURI(e.bookTitle),"&body=").concat(encodeURI(h))}),u.find("input[name=thispage]").trigger("change"),u.appendTo(t)}_getSocialShareUrl(){return this.br.$(".thispage-social").prop("checked")?window.location.href:"".concat(document.location.protocol,"//").concat(window.location.hostname).concat(window.location.pathname)}buildInfoDiv(t){const e=this.br;t.find(".BRfloatBody, .BRfloatCover, .BRfloatFoot").remove();const n=wn('<div class="BRinfoLeftCol"></div>');e.thumbnail&&n.append(wn(`
        <div class="BRimageW">
          <img src="`.concat(e.thumbnail,'" alt="').concat((0,it.Zn)(e.bookTitle),`" />
        </div>`)));const i=wn('<div class="BRinfoRightCol">');for(const b of e.metadata){var l=b.extraValueClass;const w=l===void 0?"":l,x=b.label,P=b.value,O=x==="Title"?(0,it.Zn)(P):P;i.append(wn(`
        <div class="BRinfoValueWrapper">
          <div class="BRinfoLabel">`.concat(x,`</div>
          <div class="BRinfoValue `).concat(w,'">').concat(O,`</div>
        </div>`)))}const u=e.bookUrlMoreInfo?e.bookUrlMoreInfo:e.bookTitle;u&&e.bookUrl&&i.append(wn(`
        <div class="BRinfoValueWrapper">
          <div class="BRinfoMoreInfoWrapper">
            <a class="BRinfoMoreInfo" href="`.concat(e.bookUrl,`">
              `).concat((0,it.Zn)(u),`
            </a>
          </div>
        </div>`)));const h=wn('<div class="BRfloatFoot BRinfoFooter"></div>'),v=wn('<div class="BRinfoW mv20-lg">').append([n,i,wn('<br style="clear:both"/>')]);t.append(v,h).addClass("wide")}getToolBarHeight(){const t=this.br.refs.$BRtoolbar;return t&&t.css("display")==="block"?t.outerHeight()+parseInt(t.css("top")):0}}function ml(r,t,e,n){const i=window.screenLeft!=null?window.screenLeft:screen.left,l=window.screenTop!=null?window.screenTop:screen.top,u=(window.innerWidth||document.documentElement.clientWidth||screen.width)/2-t/2+i,h=(window.innerHeight||document.documentElement.clientHeight||screen.height)/2-e/2+l,v="status=1,width=".concat(t,",height=").concat(e,",top=").concat(h,",left=").concat(u);window.open(r,n,v)}rt(8350),rt(6910),rt(237);class Gs{constructor(t){var e,n,i,l;this.br=t,this.reduceSet=t.reduceSet,this.ppi=(e=(n=t.options)===null||n===void 0?void 0:n.ppi)!==null&&e!==void 0?e:Oo.ppi,this.pageProgression=(i=(l=t.options)===null||l===void 0?void 0:l.pageProgression)!==null&&i!==void 0?i:Oo.pageProgression,this._medianPageSize=null,this._getDataFlattenedCached=null}getMedianPageSizeInches(){if(this._medianPageSize)return this._medianPageSize;const t=[],e=[];for(const n of this.pagesIterator())t.push(n.widthInches),e.push(n.heightInches);return t.sort((n,i)=>n-i),e.sort((n,i)=>n-i),this._medianPageSize={width:t[Math.floor(t.length/2)],height:e[Math.floor(e.length/2)]},this._medianPageSize}_getPageWidth(t){return t=(0,it.qE)(t,0,this.getNumLeafs()-1),this.getPageWidth(t)}_getPageHeight(t){const e=(0,it.qE)(t,0,this.getNumLeafs()-1);return this.getPageHeight(e)}getPageIndex(t){const e=this.getPageIndices(t);return e.length?e[e.length-1]:void 0}getPageIndices(t){const e=[];if(t.slice(0,1)=="n")try{const n=t.slice(1,t.length),i=parseInt(n);return e.push(i),e}catch{}for(let n=0;n<this.getNumLeafs();n++)this.getPageNum(n)==t&&e.push(n);return e}getPageName(t){return"Page "+this.getPageNum(t)}getNumLeafs(){return this.br.numLeafs!==void 0?this.br.numLeafs:this._getDataFlattened().length}getPageWidth(t){return this.getPageProp(t,"width")}getPageHeight(t){return this.getPageProp(t,"height")}getPageURI(t,e,n){if(this.getPageProp(t,"viewable",!0))return this.getPageProp(t,"uri");{const i=this.br.options.unviewablePageURI;return i.startsWith(".")?this.br.options.imagesBaseURL+i:i}}getPageSide(t){return this.getPageProp(t,"pageSide")||(t%2==0?"R":"L")}getPageNum(t){const e=this.getPageProp(t,"pageNum");return e===void 0?"n".concat(t):e}getPageProp(t,e){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:void 0;return this._getDataProp(t,e,n)}getSpreadIndices(t){return this.pageProgression=="rl"?this.getPageSide(t)=="R"?[t+1,t]:[t,t-1]:this.getPageSide(t)=="L"?[t,t+1]:[t-1,t]}leafNumToIndex(t){const e=this._getDataFlattened().findIndex(n=>n.leafNum==t);return e>-1?e:t}parsePageString(t){let e;const n=/^leaf(\d+)/.exec(t);return n?(e=this.leafNumToIndex(parseInt(n[1],10)),e===null&&(e=void 0)):e=this.getPageIndex(t),e}getPage(t){let e=!(arguments.length>1&&arguments[1]!==void 0)||arguments[1];const n=this.getNumLeafs();if(e||!(t<0||t>=n))return t<0&&t>=-n&&(t+=n),new Ao(this,t%=n)}pagesIterator(){var t=this;let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=e.start,i=n===void 0?0:n,l=e.end,u=l===void 0?1/0:l,h=e.combineConsecutiveUnviewables,v=h!==void 0&&h;return(function*(){i=Math.max(0,i),u=Math.min(u,t.getNumLeafs());for(let b=i;b<u;b++){const w=t.getPage(b);v&&w.isConsecutiveUnviewable||(yield w)}})()}_getDataFlattened(){if(this._getDataFlattenedCached&&this._getDataFlattenedCached[1]===this.br.data.length)return this._getDataFlattenedCached[0];let t=null,e=null,n=0;const i=this.br.data.flatMap(l=>l.map(u=>(u.pageSide||(u.pageSide=t===null?l.length===2?"L":"R":t==="L"?"R":"L"),t=u.pageSide,u.viewable===!1?u.unviewablesStart=e===null?e=n:e:e=null,n++,u)));return this._getDataFlattenedCached=[i,this.br.data.length],i}_getDataProp(t,e){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:void 0;const i=this._getDataFlattened();return isNaN(t)||t<0||t>=i.length||i[t][e]===void 0?n:i[t][e]}}class Ao{constructor(t,e){const n=t._getDataProp(e,"ppi",t.ppi);this.ppi=Math.max(n<10?t.ppi:n,10),this.book=t,this.index=e,this.width=t.getPageWidth(e),this.widthInches=this.width/this.ppi,this.height=t.getPageHeight(e),this.heightInches=this.height/this.ppi,this.pageSide=t.getPageSide(e),this.leafNum=t._getDataProp(e,"leafNum",this.index),this.isViewable=t._getDataProp(e,"viewable",!0),this.unviewablesStart=t._getDataProp(e,"unviewablesStart")||null,this.isConsecutiveUnviewable=!this.isViewable&&this.unviewablesStart!=this.index,this._rawData=this.book._getDataFlattened()[this.index]}makeViewable(){let t=!(arguments.length>0&&arguments[0]!==void 0)||arguments[0];if(this.isViewable!=t)if(t){this._rawData.viewable=!0,delete this._rawData.unviewablesStart;for(const e of this.book.pagesIterator({start:this.index+1})){if(e.isViewable)break;e._rawData.unviewablesStart=this.index+1}}else{this._rawData.viewable=!1,this._rawData.unviewablesStart=this.prev&&!this.prev.isViewable?this.prev.unviewablesStart:this.index;for(const e of this.book.pagesIterator({start:this.index+1})){if(!e.isViewable)break;e._rawData.unviewablesStart=this._rawData.unviewablesStart}}}get prev(){return this.findPrev()}get next(){return this.findNext()}get left(){return this.book.pageProgression==="lr"?this.prev:this.next}get right(){return this.book.pageProgression==="lr"?this.next:this.prev}get spread(){return{left:this.pageSide==="L"?this:this.left,right:this.pageSide==="R"?this:this.right}}goLeft(t){const e=this.book.pageProgression==="lr"?this.index-t:this.index+t;return this.book.getPage(e)}goRight(t){const e=this.book.pageProgression==="lr"?this.index+t:this.index-t;return this.book.getPage(e)}getURI(t,e){return this.book.getPageURI(this.index,t,e)}getPageNum(){return this.book.getPageNum(this.index)}getURISrcSet(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;const n=this.book.reduceSet,i=n.floor(t),l=[];for(let u=n.decr(i);u>=1;u=n.decr(u))l.push(u);return l.map(u=>"".concat(this.getURI(u,e)," ").concat(i/u,"x")).join(", ")}findNext(){let t=(arguments.length>0&&arguments[0]!==void 0?arguments[0]:{}).combineConsecutiveUnviewables,e=t!==void 0&&t;return this.book.pagesIterator({start:this.index+1,combineConsecutiveUnviewables:e}).next().value}findPrev(){let t=(arguments.length>0&&arguments[0]!==void 0?arguments[0]:{}).combineConsecutiveUnviewables,e=t!==void 0&&t;if(this.index!=0){if(e){if(this.isConsecutiveUnviewable)return this.book.getPage(this.unviewablesStart);{const n=new Ao(this.book,this.index-1);return n.isViewable?n:n.findPrev({combineConsecutiveUnviewables:e})}}return new Ao(this.book,this.index-1)}}findLeft(){let t=(arguments.length>0&&arguments[0]!==void 0?arguments[0]:{}).combineConsecutiveUnviewables,e=t!==void 0&&t;return this.book.pageProgression==="lr"?this.findPrev({combineConsecutiveUnviewables:e}):this.findNext({combineConsecutiveUnviewables:e})}findRight(){let t=(arguments.length>0&&arguments[0]!==void 0?arguments[0]:{}).combineConsecutiveUnviewables,e=t!==void 0&&t;return this.book.pageProgression==="lr"?this.findNext({combineConsecutiveUnviewables:e}):this.findPrev({combineConsecutiveUnviewables:e})}}var vl,Zt=rt(7921),ls=rt(6106),Xs=rt(395);function Sr(r,t,e){return(t=(function(n){var i=(function(l){if(typeof l!="object"||!l)return l;var u;if(typeof Symbol<"u"&&(u=l[Symbol.toPrimitive])!==void 0){var h=u.call(l,"string");if(typeof h!="object")return h;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(l)})(n);return typeof i=="symbol"?i:i+""})(t))in r?Object.defineProperty(r,t,{value:e,enumerable:!0,configurable:!0,writable:!0}):r[t]=e,r}class Uc{constructor(t){Sr(this,"scaleCenter",{x:.5,y:.5}),Sr(this,"_preventEvent",e=>(e.preventDefault(),!1)),Sr(this,"_pinchStart",async()=>{var e,n;this.pinching||(0,Xs.un)()&&(await(0,it.yy)(0),this.touchesMonitor.touches<2)||(this.pinching=!0,this.oldScale=1,this.mode.$visibleWorld.classList.add("BRsmooth-zooming"),this.mode.$visibleWorld.style.willChange="transform",this.mode.autoFit="none",this.detachCtrlZoom(),(e=(n=this.mode).detachScrollListeners)===null||e===void 0||e.call(n),this.interact.gesturable({listeners:{start:this._pinchStart,move:this._pinchMove,end:this._pinchEnd}}))}),Sr(this,"_pinchMove",async e=>{this.pinching&&(this.lastEvent={scale:e.scale,clientX:e.clientX,clientY:e.clientY},this.pinchMoveFrame||(this.pinchMoveFrame=this.bufferFn(this._drawPinchZoomFrame)))}),Sr(this,"_pinchEnd",async()=>{var e,n;this.pinching&&(this.pinching=!1,this.interact.gesturable({listeners:{start:this._pinchStart,end:this._pinchEnd}}),await this.pinchMoveFramePromise,this.scaleCenter={x:.5,y:.5},this.oldScale=1,this.mode.$visibleWorld.classList.remove("BRsmooth-zooming"),this.mode.$visibleWorld.style.willChange="auto",this.attachCtrlZoom(),(e=(n=this.mode).attachScrollListeners)===null||e===void 0||e.call(n))}),Sr(this,"_drawPinchZoomFrame",async()=>{if(!this.pinching)return void(this.pinchMoveFrame=null);this.mode.$container.style.overflow="hidden",this.pinchMoveFramePromiseRes=null,this.pinchMoveFramePromise=new Promise(i=>this.pinchMoveFramePromiseRes=i),this.updateScaleCenter({clientX:this.lastEvent.clientX,clientY:this.lastEvent.clientY});const e=this.mode.scale,n=e*this.lastEvent.scale/this.oldScale;e!=n&&(this.mode.scale=n,await this.pinchMoveFramePromise),this.mode.$container.style.overflow="auto",this.oldScale=this.lastEvent.scale,this.pinchMoveFrame=null}),Sr(this,"_dragMove",async e=>{this.pinching&&await this._pinchEnd(),this.mode.$container.scrollTop-=e.dy,this.mode.$container.scrollLeft-=e.dx}),Sr(this,"_handleCtrlWheel",e=>{if(!e.ctrlKey)return;e.preventDefault();const n=/Mac/i.test(navigator.platform)?.045:.03;this.updateScaleCenter(e),this.mode.autoFit="none",this.mode.scale*=1-Math.sign(e.deltaY)*n}),this.mode=t,this.pinching=!1,this.pinchMoveFrame=null,this.pinchMoveFramePromise=Promise.resolve(),this.oldScale=1,this.lastEvent=null,this.attached=!1,this.bufferFn=window.requestAnimationFrame.bind(window)}attach(){this.attached||(this.attachCtrlZoom(),this.mode.$container.addEventListener("gesturestart",this._pinchStart),this.mode.$container.addEventListener("gesturechange",this._preventEvent),this.mode.$container.addEventListener("gestureend",this._pinchEnd),(0,Xs.un)()&&(this.touchesMonitor=new hf(this.mode.$container),this.touchesMonitor.attach()),this.mode.$container.style.touchAction="pan-x pan-y",this.interact=Ga(this.mode.$container),this.interact.gesturable({listeners:{start:this._pinchStart,end:this._pinchEnd}}),(0,Xs.ij)()&&(this.mode.$container.style.touchAction="none",this.interact.draggable({inertia:{resistance:2,minSpeed:100,allowResume:!0},listeners:{move:this._dragMove}})),this.attached=!0)}detach(){var t,e;this.detachCtrlZoom(),this.mode.$container.removeEventListener("gesturestart",this._pinchStart),this.mode.$container.removeEventListener("gesturechange",this._preventEvent),this.mode.$container.removeEventListener("gestureend",this._pinchEnd),(t=this.touchesMonitor)===null||t===void 0||(e=t.detach)===null||e===void 0||e.call(t),this.interact.unset(),Ga.removeDocument(document),this.attached=!1}attachCtrlZoom(){window.addEventListener("wheel",this._handleCtrlWheel,{passive:!1})}detachCtrlZoom(){window.removeEventListener("wheel",this._handleCtrlWheel)}updateScaleCenter(t){let e=t.clientX,n=t.clientY;const i=this.mode.htmlDimensionsCacher.boundingClientRect;this.scaleCenter={x:(e-i.left)/this.mode.htmlDimensionsCacher.clientWidth,y:(n-i.top)/this.mode.htmlDimensionsCacher.clientHeight}}updateViewportOnZoom(t,e){var n;const i=this.mode.$container,l=i.scrollTop,u=i.scrollLeft,h=this.mode.htmlDimensionsCacher.clientWidth,v=this.mode.htmlDimensionsCacher.clientHeight,b=t/e,w=this.scaleCenter.x,x=this.scaleCenter.y,P=b*(u+w*h),O=b*(l+x*v);i.scrollTop=O-x*v,i.scrollLeft=P-w*h,(n=this.pinchMoveFramePromiseRes)===null||n===void 0||n.call(this)}}class hf{constructor(t){Sr(this,"_updateTouchCount",e=>{this.touches=e.touches.length}),this.container=t,this.touches=0}attach(){this.container.addEventListener("touchstart",this._updateTouchCount),this.container.addEventListener("touchend",this._updateTouchCount)}detach(){this.container.removeEventListener("touchstart",this._updateTouchCount),this.container.removeEventListener("touchend",this._updateTouchCount)}}function yo(r,t,e){return(t=(function(n){var i=(function(l){if(typeof l!="object"||!l)return l;var u;if(typeof Symbol<"u"&&(u=l[Symbol.toPrimitive])!==void 0){var h=u.call(l,"string");if(typeof h!="object")return h;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(l)})(n);return typeof i=="symbol"?i:i+""})(t))in r?Object.defineProperty(r,t,{value:e,enumerable:!0,configurable:!0,writable:!0}):r[t]=e,r}class Hc{constructor(t){yo(this,"clientWidth",100),yo(this,"clientHeight",100),yo(this,"boundingClientRect",{top:0,left:0}),yo(this,"updateClientSizes",()=>{const e=this.element.getBoundingClientRect();this.clientWidth=this.element.clientWidth,this.clientHeight=this.element.clientHeight,this.boundingClientRect.top=e.top,this.boundingClientRect.left=e.left}),yo(this,"debouncedUpdateClientSizes",(0,it.sg)(this.updateClientSizes,150,!1)),this.element=t}attachResizeListener(){(arguments.length>0&&arguments[0]!==void 0?arguments[0]:window).addEventListener("resize",this.debouncedUpdateClientSizes)}detachResizeListener(){(arguments.length>0&&arguments[0]!==void 0?arguments[0]:window).removeEventListener("resize",this.debouncedUpdateClientSizes)}}class ff{constructor(t,e){(function(n,i,l){(i=(function(u){var h=(function(v){if(typeof v!="object"||!v)return v;var b;if(typeof Symbol<"u"&&(b=v[Symbol.toPrimitive])!==void 0){var w=b.call(v,"string");if(typeof w!="object")return w;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(v)})(u);return typeof h=="symbol"?h:h+""})(i))in n?Object.defineProperty(n,i,{value:l,enumerable:!0,configurable:!0,writable:!0}):n[i]=l})(this,"onScroll",()=>{this.element.classList.add(this.className),clearTimeout(this.timeout),this.timeout=setTimeout(()=>{this.element.classList.remove(this.className)},600)}),this.element=t,this.className=e,this.timeout=null}attach(){this.element.addEventListener("scroll",this.onScroll)}detach(){this.element.removeEventListener("scroll",this.onScroll)}}function li(r,t,e){return(t=(function(n){var i=(function(l){if(typeof l!="object"||!l)return l;var u;if(typeof Symbol<"u"&&(u=l[Symbol.toPrimitive])!==void 0){var h=u.call(l,"string");if(typeof h!="object")return h;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(l)})(n);return typeof i=="symbol"?i:i+""})(t))in r?Object.defineProperty(r,t,{value:e,enumerable:!0,configurable:!0,writable:!0}):r[t]=e,r}class qc{constructor(t){li(this,"screenDPI",(0,it.b_)()),li(this,"worldUnitsToRenderedPixels",e=>e*this.screenDPI),li(this,"renderedPixelsToWorldUnits",e=>e/this.screenDPI),li(this,"renderedPixelsToVisiblePixels",e=>e*this.mode.scale),li(this,"visiblePixelsToRenderedPixels",e=>e/this.mode.scale),li(this,"worldUnitsToVisiblePixels",e=>this.renderedPixelsToVisiblePixels(this.worldUnitsToRenderedPixels(e))),li(this,"visiblePixelsToWorldUnits",e=>this.renderedPixelsToWorldUnits(this.visiblePixelsToRenderedPixels(e))),this.mode=t}}function Wc(){Wc=function(){return r};var r={elementsDefinitionOrder:[["method"],["field"]],initializeInstanceElements:function(t,e){["method","field"].forEach(function(n){e.forEach(function(i){i.kind===n&&i.placement==="own"&&this.defineClassElement(t,i)},this)},this)},initializeClassElements:function(t,e){var n=t.prototype;["method","field"].forEach(function(i){e.forEach(function(l){var u=l.placement;if(l.kind===i&&(u==="static"||u==="prototype")){var h=u==="static"?t:n;this.defineClassElement(h,l)}},this)},this)},defineClassElement:function(t,e){var n=e.descriptor;if(e.kind==="field"){var i=e.initializer;n={enumerable:n.enumerable,writable:n.writable,configurable:n.configurable,value:i===void 0?void 0:i.call(t)}}Object.defineProperty(t,e.key,n)},decorateClass:function(t,e){var n=[],i=[],l={static:[],prototype:[],own:[]};if(t.forEach(function(h){this.addElementPlacement(h,l)},this),t.forEach(function(h){if(!xo(h))return n.push(h);var v=this.decorateElement(h,l);n.push(v.element),n.push.apply(n,v.extras),i.push.apply(i,v.finishers)},this),!e)return{elements:n,finishers:i};var u=this.decorateConstructor(n,e);return i.push.apply(i,u.finishers),u.finishers=i,u},addElementPlacement:function(t,e,n){var i=e[t.placement];if(!n&&i.indexOf(t.key)!==-1)throw new TypeError("Duplicated element ("+t.key+")");i.push(t.key)},decorateElement:function(t,e){for(var n=[],i=[],l=t.decorators,u=l.length-1;u>=0;u--){var h=e[t.placement];h.splice(h.indexOf(t.key),1);var v=this.fromElementDescriptor(t),b=this.toElementFinisherExtras((0,l[u])(v)||v);t=b.element,this.addElementPlacement(t,e),b.finisher&&i.push(b.finisher);var w=b.extras;if(w){for(var x=0;x<w.length;x++)this.addElementPlacement(w[x],e);n.push.apply(n,w)}}return{element:t,finishers:i,extras:n}},decorateConstructor:function(t,e){for(var n=[],i=e.length-1;i>=0;i--){var l=this.fromClassDescriptor(t),u=this.toClassDescriptor((0,e[i])(l)||l);if(u.finisher!==void 0&&n.push(u.finisher),u.elements!==void 0){t=u.elements;for(var h=0;h<t.length-1;h++)for(var v=h+1;v<t.length;v++)if(t[h].key===t[v].key&&t[h].placement===t[v].placement)throw new TypeError("Duplicated element ("+t[h].key+")")}}return{elements:t,finishers:n}},fromElementDescriptor:function(t){var e={kind:t.kind,key:t.key,placement:t.placement,descriptor:t.descriptor};return Object.defineProperty(e,Symbol.toStringTag,{value:"Descriptor",configurable:!0}),t.kind==="field"&&(e.initializer=t.initializer),e},toElementDescriptors:function(t){if(t!==void 0)return(e=t,(function(n){var i=typeof Symbol<"u"&&n[Symbol.iterator]||n["@@iterator"];if(Array.isArray(n)&&(i==null||i===(typeof Symbol<"u"&&[][Symbol.iterator])||i===[]["@@iterator"]))return n;if(i!=null){for(var l,u=[],h=i.call(n);!(l=h.next()).done;)u.push(l.value);return u}})(e)||(function(n,i){if(n){if(typeof n=="string")return wl(n,i);var l={}.toString.call(n).slice(8,-1);return l==="Object"&&n.constructor&&(l=n.constructor.name),l==="Map"||l==="Set"?Array.from(n):l==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(l)?wl(n,i):void 0}})(e)||(function(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)})()).map(function(n){var i=this.toElementDescriptor(n);return this.disallowProperty(n,"finisher","An element descriptor"),this.disallowProperty(n,"extras","An element descriptor"),i},this);var e},toElementDescriptor:function(t){var e=t.kind+"";if(e!=="method"&&e!=="field")throw new TypeError(`An element descriptor's .kind property must be either "method" or "field", but a decorator created an element descriptor with .kind "`+e+'"');var n=Vc(t.key),i=t.placement+"";if(i!=="static"&&i!=="prototype"&&i!=="own")throw new TypeError(`An element descriptor's .placement property must be one of "static", "prototype" or "own", but a decorator created an element descriptor with .placement "`+i+'"');var l=t.descriptor;this.disallowProperty(t,"elements","An element descriptor");var u={kind:e,key:n,placement:i,descriptor:Object.assign({},l)};return e!=="field"?this.disallowProperty(t,"initializer","A method descriptor"):(this.disallowProperty(l,"get","The property descriptor of a field descriptor"),this.disallowProperty(l,"set","The property descriptor of a field descriptor"),this.disallowProperty(l,"value","The property descriptor of a field descriptor"),u.initializer=t.initializer),u},toElementFinisherExtras:function(t){return{element:this.toElementDescriptor(t),finisher:yl(t,"finisher"),extras:this.toElementDescriptors(t.extras)}},fromClassDescriptor:function(t){var e={kind:"class",elements:t.map(this.fromElementDescriptor,this)};return Object.defineProperty(e,Symbol.toStringTag,{value:"Descriptor",configurable:!0}),e},toClassDescriptor:function(t){var e=t.kind+"";if(e!=="class")throw new TypeError(`A class descriptor's .kind property must be "class", but a decorator created a class descriptor with .kind "`+e+'"');this.disallowProperty(t,"key","A class descriptor"),this.disallowProperty(t,"placement","A class descriptor"),this.disallowProperty(t,"descriptor","A class descriptor"),this.disallowProperty(t,"initializer","A class descriptor"),this.disallowProperty(t,"extras","A class descriptor");var n=yl(t,"finisher");return{elements:this.toElementDescriptors(t.elements),finisher:n}},runClassFinishers:function(t,e){for(var n=0;n<e.length;n++){var i=(0,e[n])(t);if(i!==void 0){if(typeof i!="function")throw new TypeError("Finishers must return a constructor.");t=i}}return t},disallowProperty:function(t,e,n){if(t[e]!==void 0)throw new TypeError(n+" can't have a ."+e+" property.")}};return r}function pf(r){var t,e=Vc(r.key);r.kind==="method"?t={value:r.value,writable:!0,configurable:!0,enumerable:!1}:r.kind==="get"?t={get:r.value,configurable:!0,enumerable:!1}:r.kind==="set"?t={set:r.value,configurable:!0,enumerable:!1}:r.kind==="field"&&(t={configurable:!0,writable:!0,enumerable:!0});var n={kind:r.kind==="field"?"field":"method",key:e,placement:r.static?"static":r.kind==="field"?"own":"prototype",descriptor:t};return r.decorators&&(n.decorators=r.decorators),r.kind==="field"&&(n.initializer=r.value),n}function gf(r,t){r.descriptor.get!==void 0?t.descriptor.get=r.descriptor.get:t.descriptor.set=r.descriptor.set}function xo(r){return r.decorators&&r.decorators.length}function bl(r){return r!==void 0&&!(r.value===void 0&&r.writable===void 0)}function yl(r,t){var e=r[t];if(e!==void 0&&typeof e!="function")throw new TypeError("Expected '"+t+"' to be a function");return e}function Vc(r){var t=(function(e){if(typeof e!="object"||!e)return e;var n;if(typeof Symbol<"u"&&(n=e[Symbol.toPrimitive])!==void 0){var i=n.call(e,"string");if(typeof i!="object")return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)})(r);return typeof t=="symbol"?t:t+""}function wl(r,t){(t==null||t>r.length)&&(t=r.length);for(var e=0,n=Array(t);e<t;e++)n[e]=r[e];return n}function Zs(r,t,e,n){var i=ha(us(r.prototype),t,e);return typeof i=="function"?function(l){return i.apply(e,l)}:i}function ha(){return ha=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(r,t,e){var n=(function(l,u){for(;!{}.hasOwnProperty.call(l,u)&&(l=us(l))!==null;);return l})(r,t);if(n){var i=Object.getOwnPropertyDescriptor(n,t);return i.get?i.get.call(arguments.length<3?r:e):i.value}},ha.apply(null,arguments)}function us(r){return us=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)},us(r)}let mf=(function(r,t,e){var n=Wc(),i=(function(u,h){class v extends h{constructor(w,x){super(),u(this),this.book=w,this.br=x}}return{F:v,d:[{kind:"field",key:"br",value:void 0},{kind:"field",decorators:[(0,Zt.MZ)({type:Object})],key:"book",value:void 0},{kind:"field",decorators:[(0,Zt.MZ)({type:Array})],key:"pages",value:()=>[]},{kind:"field",decorators:[(0,Zt.MZ)({type:Object})],key:"pageTops",value:()=>({})},{kind:"field",key:"coordSpace",value(){return new qc(this)}},{kind:"field",decorators:[(0,Zt.MZ)({type:Number})],key:"scale",value:()=>1},{kind:"field",decorators:[(0,Zt.MZ)({type:Object})],key:"visibleRegion",value:()=>({top:0,left:0,width:100,height:100})},{kind:"field",decorators:[(0,Zt.MZ)({type:Array,hasChanged:it.w1})],key:"visiblePages",value:()=>[]},{kind:"field",decorators:[(0,Zt.MZ)({type:Array})],key:"renderedPages",value:()=>[]},{kind:"field",key:"pageContainerCache",value:()=>({})},{kind:"field",decorators:[(0,Zt.P)(".br-mode-1up__world")],key:"$world",value:void 0},{kind:"field",key:"worldDimensions",value:()=>({width:100,height:100})},{kind:"get",key:"worldStyle",value:function(){const b=this.coordSpace.worldUnitsToRenderedPixels;return{width:b(this.worldDimensions.width)+"px",height:b(this.worldDimensions.height)+"px"}}},{kind:"get",key:"$container",value:function(){return this}},{kind:"field",decorators:[(0,Zt.P)(".br-mode-1up__visible-world")],key:"$visibleWorld",value:void 0},{kind:"field",key:"htmlDimensionsCacher",value(){return new Hc(this)}},{kind:"field",key:"smoothZoomer",value(){return new Uc(this)}},{kind:"field",key:"scrollClassAdder",value(){return new ff(this,"BRscrolling-active")}},{kind:"field",key:"SPACING_IN",value:()=>.2},{kind:"field",key:"ZOOM_FACTOR",value:()=>1.1},{kind:"method",key:"jumpToIndex",value:function(b){let w=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).smooth,x=w!==void 0&&w;x&&(this.style.scrollBehavior="smooth"),this.scrollTop=this.coordSpace.worldUnitsToVisiblePixels(this.pageTops[b]-this.SPACING_IN/2),x&&setTimeout(()=>this.style.scrollBehavior="",100)}},{kind:"method",key:"zoomIn",value:function(){this.scale*=this.ZOOM_FACTOR}},{kind:"method",key:"zoomOut",value:function(){this.scale*=1/this.ZOOM_FACTOR}},{kind:"method",key:"firstUpdated",value:function(b){Zs(v,"firstUpdated",this)([b]),this.htmlDimensionsCacher.updateClientSizes(),this.smoothZoomer.attach()}},{kind:"method",key:"initFirstRender",value:function(b){const w=this.book.getPage(b);this.scale=this.computeDefaultScale(w)}},{kind:"method",key:"updated",value:function(b){if(b.has("book")&&this.updatePages(),b.has("pages")&&(this.worldDimensions=this.computeWorldDimensions(),this.pageTops=this.computePageTops(this.pages,this.SPACING_IN)),b.has("visibleRegion")&&(this.visiblePages=this.computeVisiblePages()),b.has("visiblePages")&&(this.throttledUpdateRenderedPages(),this.visiblePages.length&&(this.br.displayedIndices=this.visiblePages.map(w=>w.index),this.br.updateFirstIndex(this.br.displayedIndices[0]))),b.has("scale")){const w=b.get("scale");this.$visibleWorld.style.transform="scale(".concat(this.scale,")"),this.smoothZoomer.updateViewportOnZoom(this.scale,w),this.updateVisibleRegion(),this.$world.style.transform="scale(".concat(this.scale,")")}}},{kind:"method",key:"updatePages",value:function(){this.pages=(0,it.DT)(this.book.pagesIterator({combineConsecutiveUnviewables:!0}))}},{kind:"method",key:"connectedCallback",value:function(){Zs(v,"connectedCallback",this)([]),this.htmlDimensionsCacher.attachResizeListener(),this.attachScrollListeners(),this.smoothZoomer.attach()}},{kind:"method",key:"disconnectedCallback",value:function(){this.htmlDimensionsCacher.detachResizeListener(),this.detachScrollListeners(),this.smoothZoomer.detach(),Zs(v,"disconnectedCallback",this)([])}},{kind:"method",key:"createRenderRoot",value:function(){return this}},{kind:"method",key:"render",value:function(){return(0,me.qy)(vl||(vl=(function(b,w){return w||(w=b.slice(0)),Object.freeze(Object.defineProperties(b,{raw:{value:Object.freeze(w)}}))})([`
      <div class="br-mode-1up__world" style=`,`></div>
      <div class="br-mode-1up__visible-world">
        `,`
      </div>`])),(0,ls.W)(this.worldStyle),this.renderedPages.map(b=>this.renderPage(b)))}},{kind:"field",key:"createPageContainer",value(){return b=>this.pageContainerCache[b.index]||(this.pageContainerCache[b.index]=this.br._createPageContainer(b.index))}},{kind:"field",key:"renderPage",value(){return b=>{const w=this.coordSpace.worldUnitsToRenderedPixels,x=this.coordSpace.worldUnitsToVisiblePixels,P=this.coordSpace.visiblePixelsToWorldUnits(this.htmlDimensionsCacher.clientWidth),O=w(b.widthInches),I=w(b.heightInches),R=Math.max(this.SPACING_IN,(P-b.widthInches)/2),B=this.pageTops[b.index],z="translate(".concat(w(R),"px, ").concat(w(B),"px)"),W=this.createPageContainer(b).update({dimensions:{width:O,height:I,top:0,left:0},reduce:b.width/x(b.widthInches)}).$container[0];W.style.transform=z;const K=W.classList.contains("BRpage-visible");return W.classList.toggle("BRpage-visible",this.visiblePages.includes(b))&&!K&&this.br.trigger("pageVisible",{pageContainerEl:W}),W}}},{kind:"field",key:"updateVisibleRegion",value(){return()=>{const b=this.scrollTop,w=this.scrollLeft,x=this.htmlDimensionsCacher.clientWidth,P=this.htmlDimensionsCacher.clientHeight,O=this.coordSpace.visiblePixelsToWorldUnits;this.visibleRegion={top:O(b),height:O(P),left:O(w),width:O(x)}}}},{kind:"method",key:"computeRenderedPages",value:function(){var b,w;return[(b=this.visiblePages[0])===null||b===void 0?void 0:b.prev,...this.visiblePages,(w=this.visiblePages[this.visiblePages.length-1])===null||w===void 0?void 0:w.next].filter(x=>x).slice(0,10)}},{kind:"field",key:"throttledUpdateRenderedPages",value(){return(0,it.nF)(()=>{this.renderedPages=this.computeRenderedPages(),this.requestUpdate()},100,null)}},{kind:"method",key:"computePageTops",value:function(b,w){const x={};let P=w;for(const O of b)x[O.index]=P,P+=O.heightInches+w;return x}},{kind:"method",key:"computeDefaultScale",value:function(b){const w=this.coordSpace.renderedPixelsToWorldUnits(this.clientWidth);return Math.min(1,w/(b.widthInches+2*this.SPACING_IN))||1}},{kind:"method",key:"computeWorldDimensions",value:function(){return{width:Math.max(...this.pages.map(b=>b.widthInches))+2*this.SPACING_IN,height:(0,it.cz)(this.pages.map(b=>b.heightInches))+(this.pages.length+1)*this.SPACING_IN}}},{kind:"method",key:"computeVisiblePages",value:function(){return this.pages.filter(b=>{const w=this.pageTops[b.index],x=w+b.heightInches,P=this.visibleRegion.top;return w<=P+this.visibleRegion.height&&x>=P})}},{kind:"field",key:"attachScrollListeners",value(){return()=>{this.addEventListener("scroll",this.updateVisibleRegion),this.scrollClassAdder.attach()}}},{kind:"field",key:"detachScrollListeners",value(){return()=>{this.removeEventListener("scroll",this.updateVisibleRegion),this.scrollClassAdder.detach()}}}]}})(function(u){n.initializeInstanceElements(u,l.elements)},e),l=n.decorateClass((function(u){for(var h=[],v=function(P){return P.kind==="method"&&P.key===x.key&&P.placement===x.placement},b=0;b<u.length;b++){var w,x=u[b];if(x.kind==="method"&&(w=h.find(v)))if(bl(x.descriptor)||bl(w.descriptor)){if(xo(x)||xo(w))throw new ReferenceError("Duplicated methods ("+x.key+") can't be decorated.");w.descriptor=x.descriptor}else{if(xo(x)){if(xo(w))throw new ReferenceError("Decorators can't be placed on different accessors with for the same property ("+x.key+").");w.decorators=x.decorators}gf(x,w)}else h.push(x)}return h})(i.d.map(pf)),r);return n.initializeClassElements(i.F,l.elements),n.runClassFinishers(i.F,l.finishers)})([(0,Zt.EM)("br-mode-1up")],0,me.WF);var Ys=rt(1669);function Ks(r,t,e){return(t=(function(n){var i=(function(l){if(typeof l!="object"||!l)return l;var u;if(typeof Symbol<"u"&&(u=l[Symbol.toPrimitive])!==void 0){var h=u.call(l,"string");if(typeof h!="object")return h;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(l)})(n);return typeof i=="symbol"?i:i+""})(t))in r?Object.defineProperty(r,t,{value:e,enumerable:!0,configurable:!0,writable:!0}):r[t]=e,r}function kl(r,t){return r.split(" ").map(e=>e+t).join(" ")}function xl(r){let t,e;return r.clientX!==void 0?(t=r.clientX,e=r.clientY):r.screenX!==void 0?(t=r.screenX,e=r.screenY):r.targetTouches!==void 0?(t=r.targetTouches[0].pageX,e=r.targetTouches[0].pageY):r.originalEvent===void 0?console.error("don't understand x and y for "+r.type,r):r.originalEvent.clientX!==void 0?(t=r.originalEvent.clientX,e=r.originalEvent.clientY):r.originalEvent.screenX!==void 0?(t=r.originalEvent.screenX,e=r.originalEvent.screenY):r.originalEvent.targetTouches!==void 0&&(t=r.originalEvent.targetTouches[0].pageX,e=r.originalEvent.targetTouches[0].pageY),{left:t,top:e}}const vf={dragSelector:">:first",acceptPropagatedEvent:!0,preventDefault:!0,dragstart:"mousedown touchstart",dragcontinue:"mousemove touchmove",dragend:"mouseup touchend",dragMinDistance:5,namespace:".ds",scrollWindow:!1};class Ca{constructor(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};Ks(this,"_dragStartHandler",n=>!!this._shouldAbort()||!(n.which>1||!this.settings.acceptPropagatedEvent&&n.target!=this.handling_element[0])&&(this.lastCoord=this.firstCoord=xl(n),this.handling_element.on(this.settings.dragcontinue,this._dragContinueHandler),this.settings.dragend.split(" ").forEach(i=>{this.handling_element[0].addEventListener(i,this._dragEndHandler,!0)}),this.settings.preventDefault?(n.preventDefault(),!1):void 0)),Ks(this,"_dragContinueHandler",n=>{if(this._shouldAbort())return!0;const i=xl(n),l=i.left-this.lastCoord.left,u=i.top-this.lastCoord.top,h=this.settings.scrollWindow?Ys(window):this.handling_element;return h.scrollLeft(h.scrollLeft()-l),h.scrollTop(h.scrollTop()-u),this.lastCoord=i,this.settings.preventDefault?(n.preventDefault(),!1):void 0}),Ks(this,"_dragEndHandler",n=>{if(this._shouldAbort())return!0;this.handling_element.off(this.settings.dragcontinue).off(this.settings.dragend),this.settings.dragend.split(" ").forEach(u=>{this.handling_element[0].removeEventListener(u,this._dragEndHandler,!0)});const i={left:Math.abs(this.lastCoord.left-this.firstCoord.left),top:Math.abs(this.lastCoord.top-this.firstCoord.top)},l=Math.max(i.left,i.top);return this.settings.preventDefault&&l>this.settings.dragMinDistance?(n.preventDefault(),n.stopImmediatePropagation(),n.stopPropagation(),!1):void 0}),this.handling_element=Ys(t),this.settings=Ys.extend({},vf,e||{}),this.firstCoord={left:0,top:0},this.lastCoord={left:0,top:0},this.settings.dragstart=kl(this.settings.dragstart,this.settings.namespace),this.settings.dragcontinue=kl(this.settings.dragcontinue,this.settings.namespace),this.handling_element.find(this.settings.dragSelector).on(this.settings.dragstart,this._dragStartHandler)}_shouldAbort(){return"ontouchstart"in window||"msmaxtouchpoints"in window.navigator}}function Sl(r,t,e){return(t=(function(n){var i=(function(l){if(typeof l!="object"||!l)return l;var u;if(typeof Symbol<"u"&&(u=l[Symbol.toPrimitive])!==void 0){var h=u.call(l,"string");if(typeof h!="object")return h;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(l)})(n);return typeof i=="symbol"?i:i+""})(t))in r?Object.defineProperty(r,t,{value:e,enumerable:!0,configurable:!0,writable:!0}):r[t]=e,r}class _a{constructor(){Sl(this,"br",void 0),Sl(this,"book",void 0)}parsePageSpecifier(t){const e=this.book.pageProgression=="rl";switch(t){case"left":return e?this.parsePageSpecifier("next"):this.parsePageSpecifier("prev");case"right":return e?this.parsePageSpecifier("prev"):this.parsePageSpecifier("next");case"next":return this.br.firstIndex<this.book.getNumLeafs()-1?this.book.getPage(this.br.firstIndex+1):void 0;case"prev":return this.br.firstIndex>=1?this.book.getPage(this.br.firstIndex-1):void 0;default:return this.book.getPage(t)}}}var bf=rt(1669);class Js extends _a{constructor(t,e){super(),(function(n,i,l){(i=(function(u){var h=(function(v){if(typeof v!="object"||!v)return v;var b;if(typeof Symbol<"u"&&(b=v[Symbol.toPrimitive])!==void 0){var w=b.call(v,"string");if(typeof w!="object")return w;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(v)})(u);return typeof h=="symbol"?h:h+""})(i))in n?Object.defineProperty(n,i,{value:l,enumerable:!0,configurable:!0,writable:!0}):n[i]=l})(this,"name","1up"),this.br=t,this.book=e,this.mode1UpLit=new mf(e,t),this.$el=bf(this.mode1UpLit).addClass("br-mode-1up__root BRmode1up"),this.everShown=!1}get $brContainer(){return this.br.refs.$brContainer}prepare(){const t=this.br.currentIndex();this.$brContainer.empty().css({overflow:"hidden"}).append(this.$el),setTimeout(async()=>{this.everShown||(this.mode1UpLit.initFirstRender(t),this.everShown=!0,this.mode1UpLit.requestUpdate(),await this.mode1UpLit.updateComplete,new Ca(this.mode1UpLit,{preventDefault:!0,dragSelector:".br-mode-1up__visible-world",dragstart:"mousedown",dragcontinue:"mousemove",dragend:"mouseup"})),this.mode1UpLit.jumpToIndex(t),setTimeout(()=>{this.mode1UpLit.updateVisibleRegion()})}),this.br.updateBrClasses()}jumpToIndex(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=(e.pageX,e.pageY,e.noAnimate),i=n!==void 0&&n;const l=Math.abs(this.br.currentIndex()-t),u=!i&&l>0&&l<=4;this.mode1UpLit.jumpToIndex(t,{smooth:u})}zoom(t){switch(t){case"in":this.mode1UpLit.zoomIn();break;case"out":this.mode1UpLit.zoomOut();break;default:console.error("Unsupported direction: ".concat(t))}}resizePageView(){this.mode1UpLit.htmlDimensionsCacher.updateClientSizes(),this.mode1UpLit.requestUpdate()}}var Cl,_l,Pl,El,Tl,Ol,Al,Ml,yf=rt(1669);function Fr(r,t){return t||(t=r.slice(0)),Object.freeze(Object.defineProperties(r,{raw:{value:Object.freeze(t)}}))}function Gc(r,t,e,n){var i=Xc(),l=t(function(h){i.initializeInstanceElements(h,u.elements)},e),u=i.decorateClass((function(h){for(var v=[],b=function(O){return O.kind==="method"&&O.key===P.key&&O.placement===P.placement},w=0;w<h.length;w++){var x,P=h[w];if(P.kind==="method"&&(x=v.find(b)))if(Il(P.descriptor)||Il(x.descriptor)){if(So(P)||So(x))throw new ReferenceError("Duplicated methods ("+P.key+") can't be decorated.");x.descriptor=P.descriptor}else{if(So(P)){if(So(x))throw new ReferenceError("Decorators can't be placed on different accessors with for the same property ("+P.key+").");x.decorators=P.decorators}kf(P,x)}else v.push(P)}return v})(l.d.map(wf)),r);return i.initializeClassElements(l.F,u.elements),i.runClassFinishers(l.F,u.finishers)}function Xc(){Xc=function(){return r};var r={elementsDefinitionOrder:[["method"],["field"]],initializeInstanceElements:function(t,e){["method","field"].forEach(function(n){e.forEach(function(i){i.kind===n&&i.placement==="own"&&this.defineClassElement(t,i)},this)},this)},initializeClassElements:function(t,e){var n=t.prototype;["method","field"].forEach(function(i){e.forEach(function(l){var u=l.placement;if(l.kind===i&&(u==="static"||u==="prototype")){var h=u==="static"?t:n;this.defineClassElement(h,l)}},this)},this)},defineClassElement:function(t,e){var n=e.descriptor;if(e.kind==="field"){var i=e.initializer;n={enumerable:n.enumerable,writable:n.writable,configurable:n.configurable,value:i===void 0?void 0:i.call(t)}}Object.defineProperty(t,e.key,n)},decorateClass:function(t,e){var n=[],i=[],l={static:[],prototype:[],own:[]};if(t.forEach(function(h){this.addElementPlacement(h,l)},this),t.forEach(function(h){if(!So(h))return n.push(h);var v=this.decorateElement(h,l);n.push(v.element),n.push.apply(n,v.extras),i.push.apply(i,v.finishers)},this),!e)return{elements:n,finishers:i};var u=this.decorateConstructor(n,e);return i.push.apply(i,u.finishers),u.finishers=i,u},addElementPlacement:function(t,e,n){var i=e[t.placement];if(!n&&i.indexOf(t.key)!==-1)throw new TypeError("Duplicated element ("+t.key+")");i.push(t.key)},decorateElement:function(t,e){for(var n=[],i=[],l=t.decorators,u=l.length-1;u>=0;u--){var h=e[t.placement];h.splice(h.indexOf(t.key),1);var v=this.fromElementDescriptor(t),b=this.toElementFinisherExtras((0,l[u])(v)||v);t=b.element,this.addElementPlacement(t,e),b.finisher&&i.push(b.finisher);var w=b.extras;if(w){for(var x=0;x<w.length;x++)this.addElementPlacement(w[x],e);n.push.apply(n,w)}}return{element:t,finishers:i,extras:n}},decorateConstructor:function(t,e){for(var n=[],i=e.length-1;i>=0;i--){var l=this.fromClassDescriptor(t),u=this.toClassDescriptor((0,e[i])(l)||l);if(u.finisher!==void 0&&n.push(u.finisher),u.elements!==void 0){t=u.elements;for(var h=0;h<t.length-1;h++)for(var v=h+1;v<t.length;v++)if(t[h].key===t[v].key&&t[h].placement===t[v].placement)throw new TypeError("Duplicated element ("+t[h].key+")")}}return{elements:t,finishers:n}},fromElementDescriptor:function(t){var e={kind:t.kind,key:t.key,placement:t.placement,descriptor:t.descriptor};return Object.defineProperty(e,Symbol.toStringTag,{value:"Descriptor",configurable:!0}),t.kind==="field"&&(e.initializer=t.initializer),e},toElementDescriptors:function(t){if(t!==void 0)return(e=t,(function(n){var i=typeof Symbol<"u"&&n[Symbol.iterator]||n["@@iterator"];if(Array.isArray(n)&&(i==null||i===(typeof Symbol<"u"&&[][Symbol.iterator])||i===[]["@@iterator"]))return n;if(i!=null){for(var l,u=[],h=i.call(n);!(l=h.next()).done;)u.push(l.value);return u}})(e)||(function(n,i){if(n){if(typeof n=="string")return Rl(n,i);var l={}.toString.call(n).slice(8,-1);return l==="Object"&&n.constructor&&(l=n.constructor.name),l==="Map"||l==="Set"?Array.from(n):l==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(l)?Rl(n,i):void 0}})(e)||(function(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)})()).map(function(n){var i=this.toElementDescriptor(n);return this.disallowProperty(n,"finisher","An element descriptor"),this.disallowProperty(n,"extras","An element descriptor"),i},this);var e},toElementDescriptor:function(t){var e=t.kind+"";if(e!=="method"&&e!=="field")throw new TypeError(`An element descriptor's .kind property must be either "method" or "field", but a decorator created an element descriptor with .kind "`+e+'"');var n=Zc(t.key),i=t.placement+"";if(i!=="static"&&i!=="prototype"&&i!=="own")throw new TypeError(`An element descriptor's .placement property must be one of "static", "prototype" or "own", but a decorator created an element descriptor with .placement "`+i+'"');var l=t.descriptor;this.disallowProperty(t,"elements","An element descriptor");var u={kind:e,key:n,placement:i,descriptor:Object.assign({},l)};return e!=="field"?this.disallowProperty(t,"initializer","A method descriptor"):(this.disallowProperty(l,"get","The property descriptor of a field descriptor"),this.disallowProperty(l,"set","The property descriptor of a field descriptor"),this.disallowProperty(l,"value","The property descriptor of a field descriptor"),u.initializer=t.initializer),u},toElementFinisherExtras:function(t){return{element:this.toElementDescriptor(t),finisher:Ll(t,"finisher"),extras:this.toElementDescriptors(t.extras)}},fromClassDescriptor:function(t){var e={kind:"class",elements:t.map(this.fromElementDescriptor,this)};return Object.defineProperty(e,Symbol.toStringTag,{value:"Descriptor",configurable:!0}),e},toClassDescriptor:function(t){var e=t.kind+"";if(e!=="class")throw new TypeError(`A class descriptor's .kind property must be "class", but a decorator created a class descriptor with .kind "`+e+'"');this.disallowProperty(t,"key","A class descriptor"),this.disallowProperty(t,"placement","A class descriptor"),this.disallowProperty(t,"descriptor","A class descriptor"),this.disallowProperty(t,"initializer","A class descriptor"),this.disallowProperty(t,"extras","A class descriptor");var n=Ll(t,"finisher");return{elements:this.toElementDescriptors(t.elements),finisher:n}},runClassFinishers:function(t,e){for(var n=0;n<e.length;n++){var i=(0,e[n])(t);if(i!==void 0){if(typeof i!="function")throw new TypeError("Finishers must return a constructor.");t=i}}return t},disallowProperty:function(t,e,n){if(t[e]!==void 0)throw new TypeError(n+" can't have a ."+e+" property.")}};return r}function wf(r){var t,e=Zc(r.key);r.kind==="method"?t={value:r.value,writable:!0,configurable:!0,enumerable:!1}:r.kind==="get"?t={get:r.value,configurable:!0,enumerable:!1}:r.kind==="set"?t={set:r.value,configurable:!0,enumerable:!1}:r.kind==="field"&&(t={configurable:!0,writable:!0,enumerable:!0});var n={kind:r.kind==="field"?"field":"method",key:e,placement:r.static?"static":r.kind==="field"?"own":"prototype",descriptor:t};return r.decorators&&(n.decorators=r.decorators),r.kind==="field"&&(n.initializer=r.value),n}function kf(r,t){r.descriptor.get!==void 0?t.descriptor.get=r.descriptor.get:t.descriptor.set=r.descriptor.set}function So(r){return r.decorators&&r.decorators.length}function Il(r){return r!==void 0&&!(r.value===void 0&&r.writable===void 0)}function Ll(r,t){var e=r[t];if(e!==void 0&&typeof e!="function")throw new TypeError("Expected '"+t+"' to be a function");return e}function Zc(r){var t=(function(e){if(typeof e!="object"||!e)return e;var n;if(typeof Symbol<"u"&&(n=e[Symbol.toPrimitive])!==void 0){var i=n.call(e,"string");if(typeof i!="object")return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)})(r);return typeof t=="symbol"?t:t+""}function Rl(r,t){(t==null||t>r.length)&&(t=r.length);for(var e=0,n=Array(t);e<t;e++)n[e]=r[e];return n}function Co(r,t,e,n){var i=fa(cs(r.prototype),t,e);return typeof i=="function"?function(l){return i.apply(e,l)}:i}function fa(){return fa=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(r,t,e){var n=(function(l,u){for(;!{}.hasOwnProperty.call(l,u)&&(l=cs(l))!==null;);return l})(r,t);if(n){var i=Object.getOwnPropertyDescriptor(n,t);return i.get?i.get.call(arguments.length<3?r:e):i.value}},fa.apply(null,arguments)}function cs(r){return cs=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)},cs(r)}let xf=Gc([(0,Zt.EM)("br-mode-2up")],function(r,t){class e extends t{constructor(i,l){super(),r(this),this.book=i,this.br=l}}return{F:e,d:[{kind:"field",key:"br",value:void 0},{kind:"field",decorators:[(0,Zt.MZ)({type:Object})],key:"book",value:void 0},{kind:"field",key:"coordSpace",value(){return new qc(this)}},{kind:"field",decorators:[(0,Zt.MZ)({type:Number})],key:"scale",value:()=>1},{kind:"field",key:"initialScale",value:()=>1},{kind:"field",decorators:[(0,Zt.MZ)({type:String})],key:"autoFit",value:()=>"auto"},{kind:"field",key:"flipSpeed",value:()=>400},{kind:"field",decorators:[(0,Zt.P)(".br-mode-2up__leafs--flipping")],key:"$flippingEdges",value:void 0},{kind:"field",decorators:[(0,Zt.MZ)({type:Array,hasChanged:it.w1})],key:"visiblePages",value:()=>[]},{kind:"get",key:"pageLeft",value:function(){return this.visiblePages.find(n=>n.pageSide=="L")}},{kind:"get",key:"pageRight",value:function(){return this.visiblePages.find(n=>n.pageSide=="R")}},{kind:"field",decorators:[(0,Zt.MZ)({type:Array})],key:"renderedPages",value:()=>[]},{kind:"field",key:"pageContainerCache",value:()=>({})},{kind:"field",key:"activeFlip",value:()=>null},{kind:"field",key:"_leftCoverWidth",value:()=>0},{kind:"get",key:"$container",value:function(){return this}},{kind:"get",key:"$visibleWorld",value:function(){return this.$book}},{kind:"field",decorators:[(0,Zt.P)(".br-mode-2up__book")],key:"$book",value:void 0},{kind:"get",key:"positions",value:function(){return this.computePositions(this.pageLeft,this.pageRight)}},{kind:"method",key:"computePageHeight",value:function(n){return this.book.getMedianPageSizeInches().height}},{kind:"method",key:"computePageWidth",value:function(n){return n.widthInches*this.computePageHeight(n)/n.heightInches}},{kind:"method",key:"computePositions",value:function(n,i){var l,u,h,v;const b=this.computePageWidth.bind(this),w=this.book.getNumLeafs(),x=this.activeFlip?Math.ceil(this.activeFlip.pagesFlippingCount/2)*this.PAGE_THICKNESS_IN:0,P=this.book.pageProgression=="lr"?(l=n?.index)!==null&&l!==void 0?l:0:n?w-n.index:0,O=this._leftCoverWidth+P*this.PAGE_THICKNESS_IN,I=O,R=b(n||i.right),B=O-R,z=B,W=((u=this.activeFlip)===null||u===void 0?void 0:u.direction)!="left"?0:x,K=Math.ceil(P/2)*this.PAGE_THICKNESS_IN-W,F=W+K,$=z-W,N=$-K,V=O,G=i?b(i):0,ce=V+G,ge=this.book.pageProgression=="lr"?i?w-i.index:0:(h=i?.index)!==null&&h!==void 0?h:0,p=ce,ne=((v=this.activeFlip)===null||v===void 0?void 0:v.direction)!="right"?0:x,de=p+ne,se=Math.ceil(ge/2)*this.PAGE_THICKNESS_IN-ne,ee=p+se+ne;return{leafEdgesLeftStart:N,leafEdgesLeftMainWidth:K,leafEdgesLeftMovingStart:$,leafEdgesLeftMovingWidth:W,leafEdgesLeftEnd:z,leafEdgesLeftFullWidth:F,pageLeftStart:B,pageLeftWidth:R,pageLeftEnd:I,gutter:O,pageRightStart:V,pageRightWidth:G,pageRightEnd:ce,leafEdgesRightStart:p,leafEdgesRightMovingWidth:ne,leafEdgesRightMainStart:de,leafEdgesRightMainWidth:se,leafEdgesRightEnd:ee,leafEdgesRightFullWidth:ne+se,spreadWidth:ce-B,bookWidth:ee-N}}},{kind:"field",key:"htmlDimensionsCacher",value(){return new Hc(this)}},{kind:"field",key:"smoothZoomer",value(){return new Uc(this)}},{kind:"field",key:"ZOOM_FACTOR",value:()=>1.1},{kind:"field",key:"PAGE_THICKNESS_IN",value:()=>.002},{kind:"method",key:"jumpToIndex",value:async function(n){let i=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).smooth,l=i===void 0||i;await this._flipAnimation(n,{animate:l})}},{kind:"method",key:"zoomIn",value:function(){this.scale*=this.ZOOM_FACTOR}},{kind:"method",key:"zoomOut",value:function(){this.scale*=1/this.ZOOM_FACTOR}},{kind:"method",key:"firstUpdated",value:function(n){Co(e,"firstUpdated",this)([n]),this.htmlDimensionsCacher.updateClientSizes(),this.smoothZoomer.attach()}},{kind:"method",key:"connectedCallback",value:function(){Co(e,"connectedCallback",this)([]),this.htmlDimensionsCacher.attachResizeListener(),this.smoothZoomer.attach()}},{kind:"method",key:"disconnectedCallback",value:function(){this.htmlDimensionsCacher.detachResizeListener(),this.smoothZoomer.detach(),Co(e,"disconnectedCallback",this)([])}},{kind:"method",key:"updated",value:function(n){if(n.has("book")&&(this._leftCoverWidth=this.computePageWidth(this.book.getPage(this.book.pageProgression=="lr"?0:-1))),n.has("visiblePages")&&(this.renderedPages=this.computeRenderedPages(),this.br.displayedIndices=this.visiblePages.map(i=>i.index),this.br.updateFirstIndex(this.br.displayedIndices[0])),n.has("autoFit")&&this.autoFit!="none"&&this.resizeViaAutofit(),n.has("scale")){const i=n.get("scale");this.recenter(),this.smoothZoomer.updateViewportOnZoom(this.scale,i)}}},{kind:"method",key:"createRenderRoot",value:function(){return this}},{kind:"method",key:"render",value:function(){return(0,me.qy)(Cl||(Cl=Fr([`
      <div class="br-mode-2up__book" @mouseup=`,`>
        `,`
        `,`
        `,`
      </div>`])),this.handlePageClick,this.renderLeafEdges("left"),this.renderedPages.map(n=>this.renderPage(n)),this.renderLeafEdges("right"))}},{kind:"field",key:"createPageContainer",value(){return n=>this.pageContainerCache[n.index]||(this.pageContainerCache[n.index]=this.br._createPageContainer(n.index))}},{kind:"method",key:"initFirstRender",value:function(n){const i=this.book.getPage(n),l=i.spread;this.visiblePages=(this.book.pageProgression=="lr"?[l.left,l.right]:[l.right,l.left]).filter(u=>u),this.htmlDimensionsCacher.updateClientSizes(),this.resizeViaAutofit(i),this.initialScale=this.scale}},{kind:"field",key:"renderPage",value(){return n=>{const i=this.coordSpace.worldUnitsToRenderedPixels,l=this.coordSpace.worldUnitsToVisiblePixels,u=i(this.computePageWidth(n)),h=i(this.computePageHeight(n)),v=this.visiblePages.map(P=>P.index).includes(n.index),b=this.computePositions(n.spread.left,n.spread.right),w=this.createPageContainer(n).update({dimensions:{width:u,height:h,top:0,left:i(n.pageSide=="L"?b.pageLeftStart:b.pageLeftEnd)},reduce:n.width/l(this.computePageWidth(n))}).$container[0],x=w.classList.contains("BRpage-visible");return w.classList.toggle("BRpage-visible",v)&&!x&&this.br.trigger("pageVisible",{pageContainerEl:w}),w}}},{kind:"field",key:"renderLeafEdges",value(){return n=>{var i;if(!this.visiblePages.length)return(0,me.qy)(_l||(_l=Fr([""])));if(!(n=="left"?this.positions.leafEdgesLeftFullWidth:this.positions.leafEdgesRightFullWidth))return(0,me.qy)(Pl||(Pl=Fr([""])));const l=this.coordSpace.worldUnitsToRenderedPixels,u=l(this.computePageHeight(this.visiblePages[0])),h=((i=this.activeFlip)===null||i===void 0?void 0:i.direction)==n,v=this.book.getPage(this.book.pageProgression=="lr"?0:this.book.getNumLeafs()-1),b=this.book.getPage(this.book.pageProgression=="lr"?this.book.getNumLeafs()-1:0),w=h?this.activeFlip.pagesFlippingCount:0,x=n=="left"?[v.index,this.pageLeft.goLeft(w).index]:[this.pageRight.goRight(w).index,b.index],P={width:"".concat(l(n=="left"?this.positions.leafEdgesLeftMainWidth:this.positions.leafEdgesRightMainWidth),"px"),height:"".concat(u,"px"),left:"".concat(l(n=="left"?this.positions.leafEdgesLeftStart:this.positions.leafEdgesRightMainStart),"px")},O=(0,me.qy)(El||(El=Fr([`
      <br-leaf-edges
        leftIndex=`,`
        rightIndex=`,`
        .book=`,`
        .pageClickHandler=`,`
        side=`,`
        class="br-mode-2up__leafs br-mode-2up__leafs--`,`"
        style=`,`
      ></br-leaf-edges>
    `])),x[0],x[1],this.book,I=>this.br.jumpToIndex(I,{ariaLive:!0}),n,n,(0,ls.W)(P));if(h){const I=l(n=="left"?this.positions.leafEdgesLeftMovingWidth:this.positions.leafEdgesRightMovingWidth),R={width:"".concat(I,"px"),height:"".concat(u,"px"),left:"".concat(l(n=="left"?this.positions.leafEdgesLeftMovingStart:this.positions.leafEdgesRightStart),"px"),pointerEvents:"none",transformOrigin:"".concat(l(n=="left"?this.positions.pageLeftWidth:-this.positions.pageRightWidth)+I/2,"px 0")},B=(0,me.qy)(Tl||(Tl=Fr([`
        <br-leaf-edges
          leftIndex=`,`
          rightIndex=`,`
          .book=`,`
          side=`,`
          class="br-mode-2up__leafs br-mode-2up__leafs--`,` br-mode-2up__leafs--flipping"
          style=`,`
        ></br-leaf-edges>
      `])),this.activeFlip.pagesFlipping[0],this.activeFlip.pagesFlipping[1],this.book,n,n,(0,ls.W)(R));return n=="left"?(0,me.qy)(Ol||(Ol=Fr(["","",""])),O,B):(0,me.qy)(Al||(Al=Fr(["","",""])),B,O)}return O}}},{kind:"method",key:"resizeViaAutofit",value:function(){let n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:this.visiblePages[0];this.scale=this.computeScale(n,this.autoFit)}},{kind:"method",key:"recenter",value:function(){let n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:this.visiblePages[0];const i=this.computeTranslate(n,this.scale);this.$book.style.transform="translateX(".concat(i.x,"px) translateY(").concat(i.y,"px) scale(").concat(this.scale,")")}},{kind:"method",key:"computeRenderedPages",value:function(){var n,i,l,u;return[(n=this.visiblePages[0])===null||n===void 0||(n=n.prev)===null||n===void 0?void 0:n.prev,(i=this.visiblePages[0])===null||i===void 0?void 0:i.prev,...this.visiblePages,(l=this.visiblePages[this.visiblePages.length-1])===null||l===void 0?void 0:l.next,(u=this.visiblePages[this.visiblePages.length-1])===null||u===void 0||(u=u.next)===null||u===void 0?void 0:u.next].filter(h=>h).slice(0,10)}},{kind:"method",key:"computeScale",value:function(n,i){if(!n)return 1;const l=n.spread,u=this.computePositions(l.left,l.right).bookWidth,h=this.computePageHeight(l.left||l.right),v=this.scale;this.scale=1;const b=this.coordSpace.renderedPixelsToWorldUnits(this.htmlDimensionsCacher.clientWidth-20)/u,w=this.coordSpace.renderedPixelsToWorldUnits(this.htmlDimensionsCacher.clientHeight-20)/h;this.scale=v;let x=1;if(i=="width")x=b;else if(i=="height")x=w;else if(i=="auto")x=Math.min(b,w);else{if(i!="none")throw new Error("Invalid autoFit value: ".concat(i));x=this.scale}return x}},{kind:"method",key:"computeTranslate",value:function(n){let i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.scale;if(!n)return{x:0,y:0};const l=n.spread,u=this.computePositions(l.left,l.right),h=u.bookWidth,v=this.computePageHeight(l.left||l.right),b=this.coordSpace.worldUnitsToRenderedPixels(h)*i,w=this.coordSpace.worldUnitsToRenderedPixels(v)*i,x=this.coordSpace.worldUnitsToRenderedPixels(-u.leafEdgesLeftStart)*i,P=(this.htmlDimensionsCacher.clientWidth-b)/2+x,O=(this.htmlDimensionsCacher.clientHeight-w)/2;return{x:Math.max(x,P),y:Math.max(0,O)}}},{kind:"method",key:"_flipAnimation",value:async function(n){var i,l,u,h,v;let b=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},w=b.animate,x=w===void 0||w,P=b.flipSpeed,O=P===void 0?this.flipSpeed:P;const I=(i=this.pageLeft||this.pageRight)===null||i===void 0?void 0:i.spread;if(!I||(O=O||this.flipSpeed,n=this.parseNextSpread(n),this.activeFlip||!n))return;const R=this.book.pageProgression,B=(l=(u=I.left)===null||u===void 0?void 0:u.index)!==null&&l!==void 0?l:R=="lr"?-1:this.book.getNumLeafs(),z=(h=(v=n.left)===null||v===void 0?void 0:v.index)!==null&&h!==void 0?h:R=="lr"?-1:this.book.getNumLeafs();if(B==z)return;const W=this.renderedPages.map(ge=>ge.index),K=[];for(const ge of[n.left,n.right])ge&&(K.push(this.createPageContainer(ge)),W.includes(ge.index)||this.renderedPages.push(ge));const F=this.computeTranslate(I.left||I.right,this.scale),$=this.computeTranslate(n.left||n.right,this.scale),N=Math.sqrt(($.x-F.x)**2+($.y-F.y)**2);let V="translate(".concat($.x,"px, ").concat($.y,"px)");if(N<50){var G;const ge=(G=this.$book.style.transform.match(/translate\([^)]+\)/))===null||G===void 0?void 0:G[0];ge&&(V=ge)}const ce="".concat(V," scale(").concat(this.scale,")");if(x&&"animate"in Element.prototype){const ge=R=="lr"?z>B?"right":"left":z>B?"left":"right";this.activeFlip={direction:ge,pagesFlipping:[B,z],pagesFlippingCount:Math.abs(z-B)},this.classList.add("br-mode-2up--flipping-".concat(ge)),this.classList.add("BRpageFlipping"),this.requestUpdate(),await this.updateComplete,this.visiblePages.map(U=>this.pageContainerCache[U.index].$container).forEach(U=>U.addClass("BRpage-exiting")),K.forEach(U=>U.$container.addClass("BRpage-entering"));const p={duration:O+this.activeFlip.pagesFlippingCount,easing:"ease-in",fill:"none"},ne=this.$book.animate([{transform:ce}],p),de=this.$flippingEdges.animate([{transform:"rotateY(0deg)"},{transform:ge=="left"?"rotateY(-180deg)":"rotateY(180deg)"}],p),se=ge=="left"?this.querySelector(".BRpage-exiting[data-side=L]").animate([{transform:"rotateY(0deg)"},{transform:"rotateY(180deg)"}],p):this.querySelector(".BRpage-exiting[data-side=R]").animate([{transform:"rotateY(0deg)"},{transform:"rotateY(-180deg)"}],p),ee=ge=="left"?this.querySelector(".BRpage-entering[data-side=R]").animate([{transform:"rotateY(-180deg)"},{transform:"rotateY(0deg)"}],p):this.querySelector(".BRpage-entering[data-side=L]").animate([{transform:"rotateY(180deg)"},{transform:"rotateY(0deg)"}],p);ne.play(),de.play(),se.play(),ee.play(),K.forEach(U=>U.$container.addClass("BRpage-visible")),await Promise.race([(0,it.Fg)(ne,"finish"),(0,it.Fg)(de,"finish"),(0,it.Fg)(se,"finish"),(0,it.Fg)(ee,"finish")]),this.classList.remove("br-mode-2up--flipping-".concat(ge)),this.classList.remove("BRpageFlipping"),this.visiblePages.map(U=>this.pageContainerCache[U.index].$container).forEach(U=>U.removeClass("BRpage-exiting BRpage-visible")),K.forEach(U=>U.$container.removeClass("BRpage-entering")),this.activeFlip=null}this.$book.style.transform=ce,this.visiblePages=(R=="lr"?[n.left,n.right]:[n.right,n.left]).filter(ge=>ge),K.forEach(ge=>{this.br.trigger("pageVisible",{pageContainerEl:ge.$container[0]})})}},{kind:"method",key:"parseNextSpread",value:function(n){n=="next"?n=this.book.pageProgression=="lr"?"right":"left":n=="prev"&&(n=this.book.pageProgression=="lr"?"left":"right");const i=this.book.getPage(this.br.currentIndex()).spread;var l;if(n=="left")n=(l=i.left)===null||l===void 0||(l=l.findLeft({combineConsecutiveUnviewables:!0}))===null||l===void 0?void 0:l.spread;else if(n=="right"){var u;n=(u=i.right)===null||u===void 0||(u=u.findRight({combineConsecutiveUnviewables:!0}))===null||u===void 0?void 0:u.spread}return typeof n=="number"&&(n=this.book.getPage(n).spread),n instanceof Ao&&(n=n.spread),n}},{kind:"field",key:"handlePageClick",value(){return n=>{if(n.which==3&&this.br.protected)return!1;if(n.which!=1)return;const i=yf(n.target).closest(".BRpagecontainer");i.length&&(i.data("side")=="L"?this.br.left():i.data("side")=="R"&&this.br.right())}}}]}},me.WF);Gc([(0,Zt.EM)("br-leaf-edges")],function(r,t){class e extends t{constructor(){super(...arguments),r(this)}}return{F:e,d:[{kind:"field",decorators:[(0,Zt.MZ)({type:Number})],key:"leftIndex",value:()=>0},{kind:"field",decorators:[(0,Zt.MZ)({type:Number})],key:"rightIndex",value:()=>0},{kind:"field",decorators:[(0,Zt.MZ)({type:String})],key:"side",value:()=>"left"},{kind:"field",decorators:[(0,Zt.MZ)({attribute:!1})],key:"book",value:()=>null},{kind:"field",decorators:[(0,Zt.MZ)({attribute:!1,type:Function})],key:"pageClickHandler",value:()=>null},{kind:"field",decorators:[(0,Zt.P)(".br-leaf-edges__bar")],key:"$hoverBar",value:void 0},{kind:"field",decorators:[(0,Zt.P)(".br-leaf-edges__label")],key:"$hoverLabel",value:void 0},{kind:"get",key:"pageWidthPercent",value:function(){return 100/(this.rightIndex-this.leftIndex+1)}},{kind:"method",key:"render",value:function(){return(0,me.qy)(Ml||(Ml=Fr([`
      <div
        class="br-leaf-edges__bar"
        style="`,`"
      ></div>
      <div class="br-leaf-edges__label">Page</div>`])),(0,ls.W)({width:"".concat(this.pageWidthPercent,"%")}))}},{kind:"method",key:"connectedCallback",value:function(){Co(e,"connectedCallback",this)([]),this.addEventListener("mouseenter",this.onMouseEnter),this.addEventListener("mouseleave",this.onMouseLeave),this.addEventListener("click",this.onClick)}},{kind:"method",key:"disconnectedCallback",value:function(){Co(e,"disconnectedCallback",this)([]),this.addEventListener("mouseenter",this.onMouseEnter),this.removeEventListener("mousemove",this.onMouseMove),this.removeEventListener("mouseleave",this.onMouseLeave)}},{kind:"method",key:"createRenderRoot",value:function(){return this}},{kind:"field",key:"onMouseEnter",value(){return n=>{this.addEventListener("mousemove",this.onMouseMove),this.$hoverBar.style.display="block",this.$hoverLabel.style.display="block"}}},{kind:"field",key:"onMouseMove",value(){return n=>{this.$hoverBar.style.left="".concat(n.offsetX,"px"),this.side=="right"?this.$hoverLabel.style.left="".concat(n.offsetX,"px"):this.$hoverLabel.style.right="".concat(this.offsetWidth-n.offsetX,"px"),this.$hoverLabel.style.top="".concat(n.offsetY,"px");const i=this.mouseEventToPageIndex(n);this.$hoverLabel.textContent=this.book.getPageName(i)}}},{kind:"field",key:"onMouseLeave",value(){return n=>{this.removeEventListener("mousemove",this.onMouseMove),this.$hoverBar.style.display="none",this.$hoverLabel.style.display="none"}}},{kind:"field",key:"onClick",value(){return n=>{this.pageClickHandler(this.mouseEventToPageIndex(n))}}},{kind:"method",key:"mouseEventToPageIndex",value:function(n){return Math.floor(this.leftIndex+n.offsetX/this.offsetWidth*(this.rightIndex-this.leftIndex+1))}}]}},me.WF);var Sf=rt(1669);class Cf extends _a{constructor(t,e){super(),(function(n,i,l){(i=(function(u){var h=(function(v){if(typeof v!="object"||!v)return v;var b;if(typeof Symbol<"u"&&(b=v[Symbol.toPrimitive])!==void 0){var w=b.call(v,"string");if(typeof w!="object")return w;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(v)})(u);return typeof h=="symbol"?h:h+""})(i))in n?Object.defineProperty(n,i,{value:l,enumerable:!0,configurable:!0,writable:!0}):n[i]=l})(this,"name","2up"),this.br=t,this.book=e,this.mode2UpLit=new xf(e,t),this.mode2UpLit.flipSpeed=t.flipSpeed,this.$el=Sf(this.mode2UpLit).attr("autoFit",this.br.options.twoPage.autofit).addClass("br-mode-2up__root BRmode2up"),this.everShown=!1}prepare(){const t=this.br.currentIndex();this.br.refs.$brContainer.empty().css({overflow:"hidden"}).append(this.$el),this.mode2UpLit.style.opacity="0",setTimeout(async()=>{this.everShown?(await this.mode2UpLit.jumpToIndex(t,{smooth:!1}),this.resizePageView()):(this.mode2UpLit.initFirstRender(t),this.everShown=!0,this.mode2UpLit.requestUpdate(),await this.mode2UpLit.updateComplete,new Ca(this.mode2UpLit,{preventDefault:!0,dragSelector:".br-mode-2up__book",dragstart:"mousedown",dragcontinue:"mousemove",dragend:"mouseup"})),this.mode2UpLit.style.opacity="1"}),this.br.updateBrClasses()}jumpToIndex(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};e.pageX,e.pageY,e.noAnimate,this.mode2UpLit.jumpToIndex(t)}parsePageSpecifier(t){var e,n,i;const l=this.book.pageProgression=="rl",u=this.mode2UpLit.parseNextSpread(t);if(u!=null&&(e=u.left)!==null&&e!==void 0&&e.isConsecutiveUnviewable&&u.right)return u.right;const h=(n=u==null||(i=u.left)===null||i===void 0?void 0:i.index)!==null&&n!==void 0?n:l?-1:this.book.getNumLeafs();return this.book.getPage(h)}zoom(t){switch(t){case"in":this.mode2UpLit.zoomIn();break;case"out":this.mode2UpLit.zoomOut();break;default:console.error("Unsupported direction: ".concat(t))}}resizePageView(){this.mode2UpLit.htmlDimensionsCacher.updateClientSizes(),this.mode2UpLit.scale<this.mode2UpLit.initialScale&&this.mode2UpLit.autoFit=="none"&&(this.mode2UpLit.autoFit="auto"),this.mode2UpLit.autoFit!="none"&&this.mode2UpLit.resizeViaAutofit(),this.mode2UpLit.recenter()}}var ui=rt(1669);class _f extends _a{constructor(t,e){super(),(function(n,i,l){(i=(function(u){var h=(function(v){if(typeof v!="object"||!v)return v;var b;if(typeof Symbol<"u"&&(b=v[Symbol.toPrimitive])!==void 0){var w=b.call(v,"string");if(typeof w!="object")return w;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(v)})(u);return typeof h=="symbol"?h:h+""})(i))in n?Object.defineProperty(n,i,{value:l,enumerable:!0,configurable:!0,writable:!0}):n[i]=l})(this,"name","thumb"),this.br=t,this.book=e}drawLeafs(t){const e=Math.floor,n=this.book,i=this.br.refs.$brContainer.prop("scrollWidth")-20;let l,u=0,h=0,v=0,b=0,w=0;const x=[];let P;for(const p of n.pagesIterator({combineConsecutiveUnviewables:!0})){const ne=this.br.thumbWidth;u+(ne+this.br.thumbPadding)>i&&(b++,u=0,w=0),x[b]||(x[b]={}),x[b].leafs||(x[b].leafs=[],x[b].height=0,x[b].top=0),x[b].leafs[w]={num:p.index,left:u},l=e(p.height*this.br.thumbWidth/p.width),l>x[b].height&&(x[b].height=l),w===0&&(h+=this.br.thumbPadding+x[b].height),u+=ne+this.br.thumbPadding,u>v&&(v=u),w++,p.index==t&&(P=h-this.br.thumbPadding-x[b].height)}this.br.refs.$brPageViewEl.height(h);const O=e((this.br.refs.$brContainer.prop("scrollWidth")-v)/2)-14;P!==void 0&&this.br.refs.$brContainer.scrollTop(P);const I=this.br.refs.$brContainer.prop("scrollTop"),R=I+this.br.refs.$brContainer.height();let B=0,z=0;const W=[],K=[];let F=n.getNumLeafs()-1,$=0;for(let p=0;p<x.length;p++)x[p]&&(z+=this.br.thumbPadding+x[p].height,(B>=I&&B<=R||z>=I&&z<=R||B<=I&&z>=R)&&(W.push(p),x[p].leafs[0].num<F&&(F=x[p].leafs[0].num),x[p].leafs[x[p].leafs.length-1].num>$&&($=x[p].leafs[x[p].leafs.length-1].num)),B>x[p].top&&(x[p].top=B),B=z);const N=W[0],V=W[W.length-1];for(let p=1;p<this.br.thumbRowBuffer+1;p++)V+p<x.length&&W.push(V+p);for(let p=1;p<this.br.thumbRowBuffer;p++)N-p>=0&&W.push(N-p);W.sort((p,ne)=>p-ne);for(const p of W)if((0,it.KL)(p,this.br.displayedRows)){if(!x[p])continue;for(const ne of x[p].leafs){const de=ne.num,se=ne.left;{const ee=this.br.thumbWidth,U=e(n.getPageHeight(de)*this.br.thumbWidth/n.getPageWidth(de)),Z=x[p].top;let L=se+O;this.br.pageProgression=="rl"&&(L=i-ee-L),L+=this.br.thumbPadding,K.push(de);const pe=e(n.getPageWidth(de)/this.br.thumbWidth),Ie=2*Math.round(pe/2),je=this.br._createPageContainer(de).update({dimensions:{width:ee,height:U,top:Z,left:L},reduce:Ie});je.$container.data("leaf",de).on("mouseup",tt=>{this.br.updateFirstIndex(de,{suppressFragmentChange:!0}),this.br.switchMode(this.br.constMode1up,{suppressFragmentChange:!0});const Ve=this.br.viewModeOrder.shift();this.br.viewModeOrder.push(Ve),this.br._components.navbar.updateViewModeButton(ui(".viewmode"),"twopg","Two-page view"),this.br.trigger(Yn.q.fragmentChange),tt.stopPropagation()}),this.br.refs.$brPageViewEl.append(je.$container)}}}for(const p of this.br.displayedRows)if((0,it.KL)(p,W))for(const ne of(G=x[p])===null||G===void 0?void 0:G.leafs){var G;const de=ne.num;var ce;K!=null&&K.includes(de)||(ce=this.br.$(".pagediv".concat(de)))===null||ce===void 0||ce.remove()}const ge=this.br.currentIndex();ge<F?this.br.updateFirstIndex(F):ge>$&&this.br.updateFirstIndex($),this.br.displayedRows=W.slice(),this.br.$(".BRpagedivthumb_highlight").removeClass("BRpagedivthumb_highlight"),this.br.$(".pagediv"+this.br.currentIndex()).addClass("BRpagedivthumb_highlight")}lazyLoadImage(t){const e=ui(t).data("leaf"),n=ui(t).data("reduce"),i=this.br.imageCache.image(e,n),l=ui(t).parent();ui(l).append(i),ui(t).remove()}zoom(t){const e=this.br.thumbColumns;switch(t){case"in":this.br.thumbColumns-=1;break;case"out":this.br.thumbColumns+=1;break;default:console.error("Unsupported direction: ".concat(t))}this.br.thumbColumns=(0,it.qE)(this.br.thumbColumns,this.br.options.thumbMinZoomColumns,this.br.options.thumbMaxZoomColumns),this.br.thumbColumns!=e&&(this.br.displayedRows=[],this.prepare())}getThumbnailWidth(t){const e=(t+1)*this.br.thumbPadding,n=(this.br.refs.$brPageViewEl.width()-e)/(t+.5),i=Math.floor(n);return i>0?i:100}prepare(){this.br.refs.$brContainer.empty(),this.br.refs.$brContainer.css({overflowY:"scroll",overflowX:"auto"}),this.br.refs.$brPageViewEl=ui("<div class='BRpageview'></div>"),this.br.refs.$brContainer.append(this.br.refs.$brPageViewEl),this.dragScrollable=this.dragScrollable||new Ca(this.br.refs.$brContainer[0],{preventDefault:!0}),this.br.bindGestures(this.br.refs.$brContainer),this.br.thumbWidth=this.getThumbnailWidth(this.br.thumbColumns),this.br.reduce=this.book.getPageWidth(0)/this.br.thumbWidth,this.br.displayedRows=[],this.drawLeafs(this.br.currentIndex()),this.br.updateBrClasses()}jumpToIndex(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};e.pageX,e.pageY,e.noAnimate;const n=Math.floor,i=this.book,l=this.br.refs.$brContainer.prop("scrollWidth")-20,u=this.br.thumbWidth;let h=0,v=0,b=0,w=0,x=0;for(let P=0;P<=t;P++){v+(u+this.br.thumbPadding)>l&&(v=0,w=0,x=0);const O=n(i.getPageHeight(x)*this.br.thumbWidth/i.getPageWidth(x));O>w&&(w=O),x==0&&(h=b,b+=this.br.thumbPadding+w),v+=u+this.br.thumbPadding,x++}this.br.updateFirstIndex(t),this.br.refs.$brContainer.prop("scrollTop")==h?this.br.drawLeafs():(this.br.animating=!0,this.br.refs.$brContainer.stop(!0).animate({scrollTop:h},"fast",()=>{this.br.animating=!1}))}}const Pf={floor:Math.floor,decr:r=>r-1},Yc={floor:r=>2**Math.floor(Math.log2(Math.max(1,r))),decr:r=>2**(Math.log2(r)-1)},$l={pow2:Yc,integer:Pf};var Ef=rt(1669);class Tf{constructor(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=e.useSrcSet,i=n!==void 0&&n,l=e.reduceSet,u=l===void 0?Yc:l,h=e.renderPageURI,v=h===void 0?Oo.renderPageURI:h;this.book=t,this.useSrcSet=i,this.reduceSet=u,this.renderPageURI=v,this.cache={},this.defaultScale=8}image(t,e){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:null;const i=this.getFinalReduce(t,e);return this._serveImageElement(t,i,n)}getFinalReduce(t,e){const n=(this.cache[t]||[]).filter(i=>i.loaded&&i.reduce<=e);return n.length?Math.max(...n.map(l=>l.reduce)):this.reduceSet.floor(e)}imageLoaded(t,e){var n,i;const l=(n=this.cache[t])===null||n===void 0?void 0:n.find(u=>u.reduce<=e);return(i=l?.loaded)!==null&&i!==void 0&&i}getBestLoadedReduce(t){var e;let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1/0;const i=((e=this.cache[t])===null||e===void 0?void 0:e.filter(h=>h.loaded))||[];if(!i.length)return null;const l=i.filter(h=>h.reduce>=n);if(l.length)return Math.min(...l.map(h=>h.reduce));const u=i.filter(h=>h.reduce<n);return Math.max(...u.map(h=>h.reduce))}_serveImageElement(t,e){var n;let i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:null,l=(n=this.cache[t])===null||n===void 0?void 0:n.find(b=>b.reduce==e);l||(l={reduce:e,loaded:!1},(this.cache[t]||(this.cache[t]=[])).push(l));const u=this.book.getPage(t),h=u.getURI(e,0),v=Ef(i||document.createElement("img")).addClass("BRpageimage").attr("alt","Book page image").data("reduce",e).data("src",h);return this.renderPageURI(v[0],h),this.useSrcSet&&v.attr("srcset",u.getURISrcSet(e)),l.loaded||v.one("load",()=>l.loaded=!0),v}}var Of=rt(1391),en=rt(1669);function jl(r,t){var e=Object.keys(r);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(r);t&&(n=n.filter(function(i){return Object.getOwnPropertyDescriptor(r,i).enumerable})),e.push.apply(e,n)}return e}function Bl(r){for(var t=1;t<arguments.length;t++){var e=arguments[t]!=null?arguments[t]:{};t%2?jl(Object(e),!0).forEach(function(n){Af(r,n,e[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(r,Object.getOwnPropertyDescriptors(e)):jl(Object(e)).forEach(function(n){Object.defineProperty(r,n,Object.getOwnPropertyDescriptor(e,n))})}return r}function Af(r,t,e){return(t=(function(n){var i=(function(l){if(typeof l!="object"||!l)return l;var u;if(typeof Symbol<"u"&&(u=l[Symbol.toPrimitive])!==void 0){var h=u.call(l,"string");if(typeof h!="object")return h;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(l)})(n);return typeof i=="symbol"?i:i+""})(t))in r?Object.defineProperty(r,t,{value:e,enumerable:!0,configurable:!0,writable:!0}):r[t]=e,r}function $i(r,t){return(function(e,n){var i=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(Array.isArray(e)&&(i==null||i===(typeof Symbol<"u"&&[][Symbol.iterator])||i===[]["@@iterator"]))return e;if(i!=null){var l,u,h,v,b=[],w=!0,x=!1;try{if(h=(i=i.call(e)).next,n!==0)for(;!(w=(l=h.call(i)).done)&&(b.push(l.value),b.length!==n);w=!0);}catch(P){x=!0,u=P}finally{try{if(!w&&i.return!=null&&(v=i.return(),Object(v)!==v))return}finally{if(x)throw u}}return b}})(r,t)||(function(e,n){if(e){if(typeof e=="string")return Dl(e,n);var i={}.toString.call(e).slice(8,-1);return i==="Object"&&e.constructor&&(i=e.constructor.name),i==="Map"||i==="Set"?Array.from(e):i==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)?Dl(e,n):void 0}})(r,t)||(function(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)})()}function Dl(r,t){(t==null||t>r.length)&&(t=r.length);for(var e=0,n=Array(t);e<t;e++)n[e]=r[e];return n}function le(){let r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};const t=le.extendOptions({},le.defaultOptions,r,le.optionOverrides);this.setup(t)}function ci(r,t,e){(function(n,i,l,u,h){let v=(b=n.prototype[i],function(){return b.apply(this._overrideable[t],arguments)});var b;Object.defineProperty(u.prototype,h,{get:()=>v,set(w){n.prototype[i]=function(){const x=this instanceof n?this.br:this;return w.apply(x,arguments)},v=w}})})(r,e,0,le,arguments.length>3&&arguments[3]!==void 0?arguments[3]:e)}le.extendOptions=function(){for(var r=arguments.length,t=new Array(r),e=0;e<r;e++)t[e]=arguments[e];if(t.length<=1)return t[0];const n=["onePage","twoPage","vars"],i=["plugins","controls"],l=t.shift();for(const b of t)for(const w of Object.entries(b)){var u=$i(w,2);const x=u[0],P=u[1];if(n.includes(x))l[x]||(l[x]={}),l[x]=Object.assign(l[x],P);else if(i.includes(x)){l[x]||(l[x]={});for(const O of Object.entries(P)){var h,v=$i(O,2);const I=v[0],R=v[1];(h=l[x])[I]||(h[I]={}),Object.assign(l[x][I],R)}}else l[x]=P}return l},le.version=uf.rE,le.constMode1up=1,le.constMode2up=2,le.constModeThumb=3,le.PLUGINS={annotations:null,archiveAnalytics:null,autoplay:null,chapters:null,experiments:null,iframe:null,resume:null,search:null,textSelection:null,translate:null,tts:null},le.registerPlugin=function(r,t){le.PLUGINS[r]&&console.warn("Plugin ".concat(r," already registered. Overwriting.")),le.PLUGINS[r]=t},le.imageCache=null,le.constNavAnimationDuration=300,le.constResizeAnimationDuration=100,le.eventNames=Yn.q,le.defaultOptions=Oo,le.optionOverrides=le.optionOverrides||{},le.prototype.setup=function(r){var t;this.options=r,this.shell,this.bookId=r.bookId,this.server=r.server,this.subPrefix=r.subPrefix,this.bookPath=r.bookPath,this.targetTextFragment=null,this.plugins={annotations:le.PLUGINS.annotations?new le.PLUGINS.annotations(this):null,archiveAnalytics:le.PLUGINS.archiveAnalytics?new le.PLUGINS.archiveAnalytics(this):null,autoplay:le.PLUGINS.autoplay?new le.PLUGINS.autoplay(this):null,chapters:le.PLUGINS.chapters?new le.PLUGINS.chapters(this):null,experiments:le.PLUGINS.experiments?new le.PLUGINS.experiments(this):null,iframe:le.PLUGINS.iframe?new le.PLUGINS.iframe(this):null,search:le.PLUGINS.search?new le.PLUGINS.search(this):null,resume:le.PLUGINS.resume?new le.PLUGINS.resume(this):null,textSelection:le.PLUGINS.textSelection?new le.PLUGINS.textSelection(this):null,translate:le.PLUGINS.translate?new le.PLUGINS.translate(this):null,tts:le.PLUGINS.tts?new le.PLUGINS.tts(this):null};for(const h of Object.entries(this.plugins)){var e=$i(h,2);const v=e[0];e[1]||delete this.plugins[v]}for(const h of Object.entries(le.PLUGINS)){var n=$i(h,2);const v=n[0],b=n[1];!this.plugins[v]&&b&&(this.plugins[v]=new b(this))}for(const h of Object.entries(this.plugins)){var i=$i(h,2);const v=i[0],b=i[1];try{var l,u;b.setup((l=(u=this.options.plugins)===null||u===void 0?void 0:u[v])!==null&&l!==void 0?l:{}),this.options.plugins[v]=b.options}catch(w){console.error("Error setting up plugin ".concat(v),w)}}(t=this.plugins.search)!==null&&t!==void 0&&t.options.enabled&&(this.search=this.plugins.search.search.bind(this.plugins.search)),this.numLeafs=void 0,this.viewModeOrder=[],this.suppressFragmentChange=!1,this.animationFinishedCallback=null,this.constMode1up=le.constMode1up,this.constMode2up=le.constMode2up,this.constModeThumb=le.constModeThumb,this.reduce=8,this.defaults=r.defaults,this.padding=r.padding,this.reduceSet=$l[r.reduceSet],this.reduceSet||(console.warn("Invalid reduceSet ".concat(r.reduceSet,". Ignoring.")),this.reduceSet=$l[Oo.reduceSet]),this.mode=null,this.prevReadMode=null,this.ui=r.ui,this.uiAutoHide=r.uiAutoHide,this.thumbWidth=100,this.thumbRowBuffer=r.thumbRowBuffer,this.thumbColumns=r.thumbColumns,this.thumbMaxLoading=r.thumbMaxLoading,this.thumbPadding=r.thumbPadding,this.displayedRows=[],this.displayedIndices=[],this.animating=!1,this.flipSpeed=it.Ve(r.flipSpeed)||400,this.firstIndex=null,this.isFullscreenActive=r.startFullscreen||!1,this.lastScroll=null,this.showLogo=r.showLogo,this.logoURL=r.logoURL,this.imagesBaseURL=r.imagesBaseURL,this.reductionFactors=r.reductionFactors,this.onePage=r.onePage,this.twoPage=r.twoPage,this.onePageMinBreakpoint=r.onePageMinBreakpoint,this.bookTitle=r.bookTitle,this.bookUrl=r.bookUrl,this.bookUrlText=r.bookUrlText,this.bookUrlTitle=r.bookUrlTitle,this.titleLeaf=r.titleLeaf,this.metadata=r.metadata,this.thumbnail=r.thumbnail,this.bookUrlMoreInfo=r.bookUrlMoreInfo,this.enableExperimentalControls=r.enableExperimentalControls,this.el=r.el,this.pageProgression=r.pageProgression,this.protected=r.protected,this.getEmbedCode=r.getEmbedCode,this.popup=null,this.data=r.data,this.refs={},this.book=new Gs(this),r.getNumLeafs&&(this.book.getNumLeafs=r.getNumLeafs.bind(this)),r.getPageWidth&&(this.book.getPageWidth=r.getPageWidth.bind(this)),r.getPageHeight&&(this.book.getPageHeight=r.getPageHeight.bind(this)),r.getPageURI&&(this.book.getPageURI=r.getPageURI.bind(this)),r.getPageSide&&(this.book.getPageSide=r.getPageSide.bind(this)),r.getPageNum&&(this.book.getPageNum=r.getPageNum.bind(this)),r.getPageProp&&(this.book.getPageProp=r.getPageProp.bind(this)),r.getSpreadIndices&&(this.book.getSpreadIndices=r.getSpreadIndices.bind(this)),r.leafNumToIndex&&(this.book.leafNumToIndex=r.leafNumToIndex.bind(this)),this._components={navbar:new Vs(this),toolbar:new ir(this)},this._modes={mode1Up:new Js(this,this.book),mode2Up:new Cf(this,this.book),modeThumb:new _f(this,this.book)},this._overrideable={book:this.book,"_components.navbar":this._components.navbar,"_components.toolbar":this._components.toolbar,"_modes.mode1Up":this._modes.mode1Up,"_modes.mode2Up":this._modes.mode2Up,"_modes.modeThumb":this._modes.modeThumb},this.imageCache=new Tf(this.book,{useSrcSet:this.options.useSrcSet,reduceSet:this.reduceSet,renderPageURI:r.renderPageURI.bind(this)}),this.hasKeyFocus=!0},le.prototype.initializePlugin=function(r){const t=new le.PLUGINS[r](this);this.plugins[r]=t;try{var e,n;t.setup((e=(n=this.options.plugins)===null||n===void 0?void 0:n[r])!==null&&e!==void 0?e:{}),this.options.plugins[r]=t.options}catch(i){throw console.error("Error setting up plugin ".concat(r," outside of regular cycle"),i),i}try{t.init(),t.initialized=!0,this.trigger(le.eventNames.PluginInit,{pluginName:r,plugin:t})}catch(i){throw console.error("Error initializing plugin ".concat(r," outside of regular cycle"),i),i}},le.prototype.waitForPluginInit=async function(r){if(r in this.plugins)return this.plugins[r];await new Promise(t=>{this.br.on(le.eventNames.PluginInit,(e,n)=>{n.pluginName=="textSelection"&&t()})})},le.prototype.getActivePageContainerElements=function(){let r=Object.values(this._modes.mode2Up.mode2UpLit.pageContainerCache).map(t=>t.$container[0]).concat(Object.values(this._modes.mode1Up.mode1UpLit.pageContainerCache).map(t=>t.$container[0]));return this.mode==this.constModeThumb&&(r=r.concat(this.$(".BRpagecontainer").toArray())),r},le.prototype.getActivePageContainerElementsForIndex=function(r){var t,e;return[(t=this._modes.mode2Up.mode2UpLit.pageContainerCache[r])===null||t===void 0||(t=t.$container)===null||t===void 0?void 0:t[0],(e=this._modes.mode1Up.mode1UpLit.pageContainerCache[r])===null||e===void 0||(e=e.$container)===null||e===void 0?void 0:e[0],...this.mode==this.constModeThumb?this.$(".pagediv".concat(r)).toArray():[]].filter(n=>n)},Object.defineProperty(le.prototype,"activeMode",{get(){return{1:this._modes.mode1Up,2:this._modes.mode2Up,3:this._modes.modeThumb}[this.mode]}}),le.util=da,le.prototype.extendParams=function(r,t){const e=en.extend({},t);if(e.page!==void 0){const n=this.book.parsePageString(e.page);isNaN(n)||(e.index=n),delete e.page}en.extend(r,e)},le.prototype.initParams=function(){var r,t;const e={init:!0,pageFound:!1,fragmentChange:!1};if(this.titleLeaf!==void 0&&this.book.getNumLeafs()>2?e.index=this.book.leafNumToIndex(this.titleLeaf):e.index=0,this.defaults){const n=this.paramsFromFragment(this.defaults);n.page!==void 0&&(e.pageFound=!0),this.extendParams(e,n)}if((r=this.plugins.resume)!==null&&r!==void 0&&r.options.enabled){const n=this.plugins.resume.getResumeValue();n!==null&&(e.index!==n&&(e.fragmentChange=!0),e.index=n)}if(this.options.enableUrlPlugin){let n=this.paramsFromFragment(this.urlReadFragment());!Object.keys(n).length&&this.urlReadHashFragment()&&this.options.urlMode==="history"&&(n=this.paramsFromFragment(this.urlReadHashFragment())),Object.keys(n).length&&(n.page!==void 0&&(e.pageFound=!0),this.extendParams(e,n),e.fragmentChange=!0)}if((t=this.plugins.search)!==null&&t!==void 0&&t.options.enabled){const n=this.plugins.search;if(n.options.goToFirstResult=!e.pageFound,!n.initialSearchTerm)if(e.search)n.options.initialSearchTerm=e.search,n.searchTerm=e.search;else{const i=new URLSearchParams(this.readQueryString()).get("q");i&&(n.options.initialSearchTerm=it.ow(i))}}return this.suppressFragmentChange=!e.fragmentChange,e},le.prototype.getLocationSearch=function(){return window.location.search},le.prototype.getLocationHash=function(){return window.location.hash},le.prototype.readQueryString=function(){const r=this.getLocationSearch();if(r)return r;const t=this.getLocationHash(),e=t.search(/\?\w+=/);return e>-1?t.slice(e):""},le.prototype.getInitialMode=function(r){const t=en(window).width(),e=t&&t<=this.onePageMinBreakpoint;let n;if(n=r.mode?r.mode:e?this.constMode1up:this.constMode2up,this.canSwitchToMode(n)||(n=this.constMode1up),this.options.defaults)try{n=(function(i){const l={"mode/1up":1,"mode/2up":2,"mode/thumb":3};if(!(i in l))throw new df("Invalid mode string: ".concat(i));return l[i]})(this.options.defaults)}catch{}return n},le.prototype.init=function(){var r,t;this.init.initComplete=!1,this.pageScale=this.reduce;const e=this.initParams();if((r=this.urlPlugin)===null||r===void 0||r.pullFromAddressBar(),this.firstIndex=e.index?e.index:0,this.isTouchDevice="ontouchstart"in window||"msmaxtouchpoints"in window.navigator,this.refs.$br=en(this.el).empty().removeClass().addClass("ui-"+this.ui).addClass("br-ui-"+this.ui).addClass("BookReader"),this.isTouchDevice?this.refs.$br.addClass("touch"):this.refs.$br.addClass("no-touch"),this.refs.$brContainer=en("<div class='BRcontainer' dir='ltr'></div>"),this.refs.$br.append(this.refs.$brContainer),e.mode=this.getInitialMode(e),this.mode=e.mode,this.options.showToolbar&&this.initToolbar(this.mode,this.ui),this.options.showNavbar){const i=this.initNavbar();for(const l of Object.values(this.plugins))l.extendNavBar(i)}this._components.navbar.switchNavbarControls(),this.resizeBRcontainer(),this.updateFromParams(e),this.initUIStrings(),this._components.navbar.bindControlClickHandlers();for(const i of Object.values(this.plugins))i._bindNavigationHandlers();this.setupKeyListeners(),this.lastScroll=new Date().getTime(),this.refs.$brContainer.on("scroll",this,function(i){i.data.lastScroll=new Date().getTime(),i.data.constModeThumb==i.data.mode&&i.data.drawLeafsThrottled()}),this.options.autoResize&&(en(window).on("resize",this,function(i){i.data.resize()}),en(window).on("orientationchange",this,(function(i){i.data.resize()}).bind(this))),this.protected&&this.$(".BRicon.share").hide(),(t=this.plugins.search)!==null&&t!==void 0&&t.options.initialSearchTerm||(this.suppressFragmentChange=!1),this.options.startFullscreen&&this.enterFullscreen(!0);for(const i of Object.entries(this.plugins)){var n=$i(i,2);const l=n[0],u=n[1];try{u.init(),u.initialized=!0,this.trigger(le.eventNames.PluginInit,{pluginName:l,plugin:u})}catch(h){console.error("Error initializing plugin ".concat(l),h)}}this.init.initComplete=!0,this.trigger(le.eventNames.PostInit)},le.prototype.trigger=function(r){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this;const e="BookReader:"+r;it.Hs(window),window.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0,detail:{props:t}})),en(document).trigger(e,t)},le.prototype.on=function(r,t){en(document).on("BookReader:"+r,t)},le.prototype.off=function(r,t){en(document).off("BookReader:"+r,t)},le.prototype.bind=function(r,t){return this.on(r,t)},le.prototype.unbind=function(r,t){return this.off(r,t)},le.prototype.resize=function(){this.init.initComplete&&(this.resizeBRcontainer(),this._components.navbar.switchNavbarControls(),this.constMode1up==this.mode?this.onePage.autofit!="none"?(this._modes.mode1Up.resizePageView(),this.centerPageView()):(this.centerPageView(),this.displayedIndices=[],this.drawLeafsThrottled()):this.constModeThumb==this.mode?this._modes.modeThumb.prepare():this._modes.mode2Up.resizePageView(),this.trigger(le.eventNames.resize))},le.prototype.setupKeyListeners=function(){window.IntersectionObserver&&new IntersectionObserver(r=>{r.forEach(t=>{t.intersectionRatio===0?this.hasKeyFocus=!1:this.hasKeyFocus=!0})},{root:null,rootMargin:"0px",threshold:[0,.05,1]}).observe(this.refs.$br[0]),document.addEventListener("keydown",r=>{if(this.hasKeyFocus&&!(r.getModifierState("Control")||r.getModifierState("Shift")||r.getModifierState("Alt")||r.getModifierState("Meta")||r.getModifierState("Win")||it.xK()))switch(r.key){case"Home":r.preventDefault(),this.first();break;case"End":r.preventDefault(),this.last();break;case"PageDown":this.constMode2up===this.mode&&(r.preventDefault(),this.next());break;case"PageUp":this.constMode2up===this.mode&&(r.preventDefault(),this.prev());break;case"ArrowLeft":case"Left":this.constModeThumb!=this.mode&&(r.preventDefault(),this.left());break;case"ArrowRight":case"Right":this.constModeThumb!=this.mode&&(r.preventDefault(),this.right());break;case"-":case"Subtract":r.preventDefault(),this.zoom(-1);break;case"+":case"=":case"Add":r.preventDefault(),this.zoom(1);break;case"F":case"f":r.preventDefault(),this.toggleFullscreen()}})},le.prototype.drawLeafs=function(){this.constMode1up!=this.mode&&this.activeMode.drawLeafs()},le.prototype._createPageContainer=function(r){const t=new Of.LN(this.book.getPage(r,!1),{isProtected:this.protected,imageCache:this.imageCache});for(const e of Object.values(this.plugins))e._configurePageContainer(t);return t},le.prototype.bindGestures=function(r){const t=this;let e=1;r.unbind("touchmove").bind("touchmove",function(n){n.originalEvent.cancelable&&(e=n.originalEvent.touches.length),n.stopPropagation()}),r.unbind("gesturechange").bind("gesturechange",function(n){n.preventDefault(),e!==2||new Date().getTime()-t.lastScroll<500||(n.originalEvent.scale>1.5?t.zoom(1):n.originalEvent.scale<.6&&t.zoom(-1))})},le.prototype.drawLeafsThrottled=it.nF(le.prototype.drawLeafs,250),le.prototype.zoom=function(r){var t,e;r==1?this.activeMode.zoom("in"):this.activeMode.zoom("out"),(t=this.plugins.textSelection)===null||t===void 0||t.textSelectionManager.stopPageFlip(this.refs.$brContainer),(e=this.plugins.translate)===null||e===void 0||e.textSelectionManager.stopPageFlip(this.refs.$brContainer)},le.prototype.resizeBRcontainer=function(r){r?this.refs.$brContainer.animate({top:this.getToolBarHeight(),bottom:this.getFooterHeight()},this.constResizeAnimationDuration,"linear"):this.refs.$brContainer.css({top:this.getToolBarHeight(),bottom:this.getFooterHeight()})},le.prototype.scrollIntoView=function(r,t){(0,cf.N)(r,Bl(Bl({},t),{},{scrollContainer:this.activeMode.scrollContainer}))},le.prototype.centerPageView=function(){const r=this.refs.$brContainer.prop("scrollWidth"),t=this.refs.$brContainer.prop("clientWidth");r>t&&this.refs.$brContainer.prop("scrollLeft",(r-t)/2)},le.prototype.quantizeReduce=function(r,t){let e=t[0].reduce,n=Math.abs(r-e);for(let i=1;i<t.length;i++){const l=Math.abs(r-t[i].reduce);l<n&&(n=l,e=t[i].reduce)}return e},le.prototype.nextReduce=function(r,t,e){if(t==="in"){let n=0;for(let i=1;i<e.length;i++)e[i].reduce<r&&(n=i);return e[n]}if(t==="out"){const n=e.length-1;let i=n;for(let l=n;l>=0;l--)e[l].reduce>r&&(i=l);return e[i]}if(t==="auto"){const n=e.find(u=>u.autofit=="auto");if(n)return n;const i=e.filter(u=>{let h=u.autofit;return h=="height"||h=="width"});let l=null;for(let u=0;u<i.length;u++)(l===null||l.reduce<i[u].reduce)&&(l=i[u]);if(l)return l}else if(t==="height"||t==="width"){const n=e.find(i=>i.autofit==t);if(n)return n}return e[0]},le.prototype._reduceSort=(r,t)=>r.reduce-t.reduce,le.prototype.jumpToPage=function(r){let t=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).ariaLive,e=t!==void 0&&t;const n=this.book.parsePageString(r);return n!==void 0&&(this.jumpToIndex(n,{ariaLive:e}),!0)},le.prototype._isIndexDisplayed=function(r){return this.displayedIndices?this.displayedIndices.includes(r):this.currentIndex()==r},le.prototype.jumpToIndex=function(r){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},e=t.pageX,n=e===void 0?0:e,i=t.pageY,l=i===void 0?0:i,u=t.noAnimate,h=u!==void 0&&u,v=t.flipSpeed,b=v===void 0?null:v,w=t.ariaLive,x=w!==void 0&&w,P=t.triggerStop,O=P===void 0||P,I=t.allowUnviewable,R=I!==void 0&&I;const B=this.activeMode.parsePageSpecifier(r);if(b=it.Ve(b)||this.flipSpeed,B&&B.index!=this.currentIndex())if(R||B.isViewable||B.unviewablesStart==B.index)O&&this.trigger(le.eventNames.stop),this.trigger(le.eventNames.beforePageChanged,{index:B.index,ariaLive:x}),this.activeMode.jumpToIndex(B.index,{pageX:n,pageY:l,noAnimate:h,flipSpeed:b,ariaLive:x});else{var z;const W=this._isIndexDisplayed(B.unviewablesStart)?(z=B.findNext({combineConsecutiveUnviewables:!0}))===null||z===void 0?void 0:z.index:B.unviewablesStart;W!==void 0&&this.jumpToIndex(W,{pageX:n,pageY:l,noAnimate:h,flipSpeed:b,ariaLive:x})}},le.prototype.getPrevReadMode=function(r){return r===le.constMode1up||r===le.constMode2up?r:this.prevReadMode===null?le.constMode1up:void 0},le.prototype.switchMode=function(r){var t,e;let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=n.suppressFragmentChange,l=i!==void 0&&i;if(n.init,n.pageFound,typeof r=="string"&&(r={"1up":this.constMode1up,"2up":this.constMode2up,thumb:this.constModeThumb}[r]),!r)throw new Error("Invalid mode: ".concat(r));if(this.init.initComplete&&(r===this.mode||!this.canSwitchToMode(r)))return;var u,h;this.trigger(le.eventNames.stop),this.prevReadMode=this.getPrevReadMode(this.mode),this.mode!=r&&((u=(h=this.activeMode).unprepare)===null||u===void 0||u.call(h)),this.mode=r,this.pageScale!==this.reduce&&(this.reduce=this.pageScale),this.constMode1up==r?this._modes.mode1Up.prepare():this.constModeThumb==r?(this.reduce=this.quantizeReduce(this.reduce,this.reductionFactors),this._modes.modeThumb.prepare()):this._modes.mode2Up.prepare(),this.suppressFragmentChange||l||this.trigger(le.eventNames.fragmentChange);const v=r+"PageViewSelected";this.trigger(le.eventNames[v]),(t=this.plugins.textSelection)===null||t===void 0||t.textSelectionManager.stopPageFlip(this.refs.$brContainer),(e=this.plugins.translate)===null||e===void 0||e.textSelectionManager.stopPageFlip(this.refs.$brContainer)},le.prototype.updateBrClasses=function(){const r={};r[this.constMode1up]="BRmode1up",r[this.constMode2up]="BRmode2up",r[this.constModeThumb]="BRmodeThumb",this.refs.$br.removeClass("BRmode1up BRmode2up BRmodeThumb").addClass(r[this.mode]),this.isFullscreen()?(this.refs.$br.addClass("fullscreenActive"),en(document.body).addClass("BRfullscreenActive")):(this.refs.$br.removeClass("fullscreenActive"),en(document.body).removeClass("BRfullscreenActive"))},le.prototype.isFullscreen=function(){return this.isFullscreenActive},le.prototype.toggleFullscreen=async function(){let r=!(arguments.length>0&&arguments[0]!==void 0)||arguments[0];this.isFullscreen()?await this.exitFullScreen():await this.enterFullscreen(r)},le.prototype.enterFullscreen=async function(){var r,t;let e=!(arguments.length>0&&arguments[0]!==void 0)||arguments[0];this.refs.$br.addClass("BRfullscreenAnimation");const n=this.currentIndex();e&&(this._fullscreenCloseHandler=i=>{i.keyCode===27&&this.toggleFullscreen()},en(document).on("keyup",this._fullscreenCloseHandler)),en(window).width()<=this.onePageMinBreakpoint&&this.switchMode(this.constMode1up),this.isFullscreenActive=!0,this.$(".BRnav .BRicon.full").attr("title","Exit fullscreen"),this.$(".BRnav .BRicon.full .BRtooltip").text("Exit fullscreen"),this.updateBrClasses(),this.activeMode instanceof Js&&(this.activeMode.mode1UpLit.scale=this.activeMode.mode1UpLit.computeDefaultScale(this.book.getPage(n)),this.activeMode.mode1UpLit.requestUpdate(),await this.activeMode.mode1UpLit.updateComplete),this.jumpToIndex(n),(r=this.plugins.textSelection)===null||r===void 0||r.textSelectionManager.stopPageFlip(this.refs.$brContainer),(t=this.plugins.translate)===null||t===void 0||t.textSelectionManager.stopPageFlip(this.refs.$brContainer),this.trigger(le.eventNames.fragmentChange),this.trigger(le.eventNames.fullscreenToggled),await new Promise(i=>setTimeout(i,0)),this.resize(),this.refs.$br.removeClass("BRfullscreenAnimation")},le.prototype.exitFullScreen=async function(){var r,t;this.refs.$br.addClass("BRfullscreenAnimation"),en(document).off("keyup",this._fullscreenCloseHandler);const e=en(window).width();this.options.controls.twoPage.visible&&e<=this.onePageMinBreakpoint&&this.switchMode(this.constMode2up),this.isFullscreenActive=!1,this.$(".BRnav .BRicon.full").attr("title","Go fullscreen"),this.$(".BRnav .BRicon.full .BRtooltip").text("Go fullscreen"),this.trigger(le.eventNames.fullscreenToggled),this.updateBrClasses(),await new Promise(n=>setTimeout(n,0)),this.resize(),this.activeMode instanceof Js&&(this.activeMode.mode1UpLit.scale=this.activeMode.mode1UpLit.computeDefaultScale(this.book.getPage(this.currentIndex())),this.activeMode.mode1UpLit.requestUpdate(),await this.activeMode.mode1UpLit.updateComplete),(r=this.plugins.textSelection)===null||r===void 0||r.textSelectionManager.stopPageFlip(this.refs.$brContainer),(t=this.plugins.translate)===null||t===void 0||t.textSelectionManager.stopPageFlip(this.refs.$brContainer),this.trigger(le.eventNames.fragmentChange),this.refs.$br.removeClass("BRfullscreenAnimation")},le.prototype.toggleSlider=function(){const r=this.refs.$BRnav.find(".toggle_slider"),t=this.refs.$br.find(".BRnavMobile");r.toggleClass("active"),t.toggleClass("docked")},le.prototype.currentIndex=function(){if(this.mode==this.constMode1up||this.mode==this.constModeThumb)return this.firstIndex;if(this.mode==this.constMode2up)return it.qE(this.firstIndex,0,this.book.getNumLeafs()-1);throw"currentIndex called for unimplemented mode "+this.mode},le.prototype.updateFirstIndex=function(r){var t;let e=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).suppressFragmentChange,n=e!==void 0&&e;this.firstIndex!==r&&(this.firstIndex=r,this.suppressFragmentChange||n||this.trigger(le.eventNames.fragmentChange),(t=this.plugins.search)!==null&&t!==void 0&&t.options.initialSearchTerm&&!n&&(this.suppressFragmentChange=!1),this.trigger(le.eventNames.pageChanged),this.trigger(le.eventNames.userAction))},le.prototype.right=function(){let r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},t=r.ariaLive,e=t===void 0||t,n=r.triggerStop,i=n===void 0||n;this.jumpToIndex("right",{ariaLive:e,triggerStop:i})},le.prototype.rightmost=function(){this.pageProgression!="rl"?this.last():this.first()},le.prototype.left=function(){let r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},t=r.ariaLive,e=t===void 0||t,n=r.triggerStop,i=n===void 0||n;this.jumpToIndex("left",{ariaLive:e,triggerStop:i})},le.prototype.leftmost=function(){this.pageProgression!="rl"?this.first():this.last()},le.prototype.next=function(){let r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},t=r.triggerStop,e=t===void 0||t,n=r.flipSpeed,i=n===void 0?null:n,l=r.ariaLive,u=l===void 0||l;this.jumpToIndex("next",{ariaLive:u,flipSpeed:i,triggerStop:e})},le.prototype.prev=function(){let r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},t=r.triggerStop,e=t===void 0||t,n=r.flipSpeed,i=n===void 0?null:n,l=r.ariaLive,u=l===void 0||l;this.jumpToIndex("prev",{ariaLive:u,flipSpeed:i,triggerStop:e})},le.prototype.first=function(){let r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},t=r.ariaLive,e=t===void 0||t,n=r.triggerStop,i=n!==void 0&&n;this.jumpToIndex(0,{ariaLive:e,triggerStop:i})},le.prototype.last=function(){let r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},t=r.ariaLive,e=t===void 0||t,n=r.triggerStop,i=n!==void 0&&n;this.jumpToIndex(this.book.getNumLeafs()-1,{ariaLive:e,triggerStop:i})},le.prototype.initNavbar=Vs.prototype.init,ci(Vs,"_components.navbar","init","initNavbar"),le.prototype.buildToolbarElement=ir.prototype.buildToolbarElement,ci(ir,"_components.toolbar","buildToolbarElement"),le.prototype.initToolbar=ir.prototype.initToolbar,ci(ir,"_components.toolbar","initToolbar"),le.prototype.buildShareDiv=ir.prototype.buildShareDiv,ci(ir,"_components.toolbar","buildShareDiv"),le.prototype.buildInfoDiv=ir.prototype.buildInfoDiv,ci(ir,"_components.toolbar","buildInfoDiv"),le.prototype.getToolBarHeight=ir.prototype.getToolBarHeight,ci(ir,"_components.toolbar","getToolBarHeight"),le.prototype.getPageURI=Gs.prototype.getPageURI,ci(Gs,"book","getPageURI"),le.prototype.updateFromParams=function(r){var t;const e=r.mode,n=e===void 0?0:e,i=r.init,l=i!==void 0&&i,u=r.fragmentChange,h=u!==void 0&&u;n&&this.switchMode(n,{init:l,suppressFragmentChange:!h}),r.index!==void 0?r.index!=this.currentIndex()&&this.jumpToIndex(r.index):r.page!==void 0&&r.page!=this.book.getPageNum(this.currentIndex())&&this.jumpToPage(r.page),(t=this.plugins.search)!==null&&t!==void 0&&t.enabled&&r.search!==void 0&&this.plugins.search.searchTerm!==r.search&&this.$(".BRsearchInput").val(r.search),this.enableThemesPlugin&&r.theme!==void 0&&this.updateTheme(r.theme)},le.prototype.canSwitchToMode=function(r){return r!=this.constMode2up&&r!=this.constModeThumb||!(this.book.getNumLeafs()<2)},le.prototype._getPageURI=function(r,t,e){const n=this.book.getPage(r,!1);return n?(t===void 0&&(t=n.height/this.twoPage.height),n.getURI(t,e)):this.imagesBaseURL+"transparent.png"},le.prototype.showProgressPopup=function(r,t){if(this.popup)return;if(this.popup=document.createElement("div"),en(this.popup).prop("className","BRprogresspopup"),typeof t=="function"){const n=document.createElement("button");n.setAttribute("title","close"),n.setAttribute("class","close-popup");const i=document.createElement("span");i.setAttribute("class","icon icon-close-dark"),en(n).append(i),n.addEventListener("click",()=>{t(),this.removeProgressPopup()}),en(this.popup).append(n)}const e=document.createElement("div");if(en(e).css({height:"20px"}).prop("className","BRprogressbar"),en(this.popup).append(e),r){const n=document.createElement("div");n.innerHTML=r,en(this.popup).append(n)}en(this.popup).appendTo(this.refs.$br)},le.prototype.removeProgressPopup=function(){en(this.popup).remove(),this.$(".BRprogresspopup").remove(),this.popup=null},le.prototype.initUIStrings=function(){const r={".logo":"Go to Archive.org",".zoom_in":"Zoom in",".zoom_out":"Zoom out",".onepg":"One-page view",".twopg":"Two-page view",".thumb":"Thumbnail view",".print":"Print this page",".embed":"Embed BookReader",".link":"Link to this book (and page)",".bookmark":"Bookmark this page",".share":"Share this book",".info":"About this book",".full":"Go fullscreen",".toggle_slider":"Toggle page controls",".book_left":"Flip left",".book_right":"Flip right",".play":"Play",".pause":"Pause",".book_top":"First page",".book_bottom":"Last page",".book_leftmost":"First page",".book_rightmost":"Last page"};this.pageProgression=="rl"&&(r[".book_leftmost"]="Last page",r[".book_rightmost"]="First page");for(const t in r)this.$(t).prop("title",r[t])},le.prototype.reloadImages=function(){this.refs.$brContainer.find("img").each(function(r,t){if(!t.complete||t.naturalHeight===0){const e=t.src;t.src="",setTimeout(function(){t.src=e},1e3)}})},le.prototype.getFooterHeight=function(){const r=this.mode==this.constMode2up?this.refs.$BRfooter:this.refs.$BRnav;if(r&&this.refs.$BRfooter){const t=r.outerHeight(),e=parseInt(this.refs.$BRfooter.css("bottom"));if(!isNaN(t)&&!isNaN(e))return t+e}return 0},le.prototype.paramsFromCurrent=function(){var r;const t={},e=this.currentIndex(),n=this.book.getPageNum(e);return(n===0||n)&&(t.page=n),t.index=e,t.mode=this.mode,this.isFullscreenActive&&(t.view="theater"),(r=this.plugins.search)!==null&&r!==void 0&&r.enabled&&(t.search=this.plugins.search.searchTerm),t},le.prototype.paramsFromFragment=function(r){const t={};r.substr(0,1)=="#"&&(r=r.substr(1));const e=parseInt(/^\d+$/.exec(r));if(!isNaN(e))return t.index=e,t;const n=r.split("/"),i={};for(let l=0;l<n.length;l+=2)i[n[l]]=n[l+1];return i.mode=="1up"?t.mode=this.constMode1up:i.mode=="2up"?t.mode=this.constMode2up:i.mode=="thumb"&&(t.mode=this.constModeThumb),i.page!==void 0&&(t.page=decodeURIComponent(i.page)),i.search!=null&&(t.search=it.ow(i.search)),i.theme!=null&&(t.theme=i.theme),t},le.prototype.fragmentFromParams=function(r){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"hash";const e=[];if(r.page!==void 0?e.push("page",encodeURIComponent(r.page)):r.index!==void 0&&e.push("page","n"+r.index),r.mode!==void 0)if(r.mode==this.constMode1up)e.push("mode","1up");else if(r.mode==this.constMode2up)e.push("mode","2up");else{if(r.mode!=this.constModeThumb)throw"fragmentFromParams called with unknown mode "+r.mode;e.push("mode","thumb")}return r.search&&t==="hash"&&e.push("search",it.GF(r.search)),e.join("/")},le.prototype.queryStringFromParams=function(r,t){let e=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"hash";const n=new URLSearchParams(t);n.delete("focus"),r.view?n.set("view",r.view):n.delete("view"),r.search&&e==="history"&&n.set("q",r.search);const i=n.toString();return i?"?".concat(i):""},le.prototype.requestPage=async function(r){if(r.isViewable)return[];if(!this.options.requestPage)return[];const t=await this.options.requestPage.call(this,r);for(const e of t)this.book.getPage(e).makeViewable();return this._modes.mode1Up.mode1UpLit.updatePages(),this.activeMode==this._modes.mode1Up&&await this._modes.mode1Up.mode1UpLit.updateComplete,t},le.prototype.$=function(r){return this.refs.$br.find(r)},window.BookReader=le;var _o=rt(9541),Cr=rt(3663);class pa extends Cr.WL{constructor(t){if(super(t),this.et=_o.s6,t.type!==Cr.OA.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===_o.s6||t==null)return this.ft=void 0,this.et=t;if(t===_o.c0)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.et)return this.ft;this.et=t;const e=[t];return e.raw=e,this.ft={_$litType$:this.constructor.resultType,strings:e,values:[]}}}pa.directiveName="unsafeHTML",pa.resultType=1;const Mf=(0,Cr.u$)(pa);var Nl;const If=(0,me.qy)(Nl||(Nl=(function(r,t){return t||(t=r.slice(0)),Object.freeze(Object.defineProperties(r,{raw:{value:Object.freeze(t)}}))})([`
<svg height="10" viewBox="0 0 13 10" width="13" xmlns="http://www.w3.org/2000/svg">
    <path
        d="m4.33333333 10-4.33333333-4.16666667 1.73333333-1.66666666 2.6 2.5 6.93333337-6.66666667 1.7333333 1.66666667z"
        fill="#fff" fill-rule="evenodd" />
</svg>
`])));var zl;const Io=(0,me.AH)(zl||(zl=(function(r,t){return t||(t=r.slice(0)),Object.freeze(Object.defineProperties(r,{raw:{value:Object.freeze(t)}}))})([`
  .ia-button {
    min-height: 3rem;
    border: none;
    cursor: pointer;
    color: var(--primaryTextColor);
    line-height: normal;
    border-radius: .4rem;
    text-align: center;
    vertical-align: middle;
    font-size: 1.4rem;
    font-family: inherit;
    display: inline-block;
    padding: .6rem 1.2rem;
    border: 1px solid transparent;

    white-space: nowrap;
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    -o-user-select: none;
    user-select: none;
  }

  .ia-button.link,
  .ia-button.external {
    min-height: unset;
    text-decoration: none;
  }

  .ia-button:disabled,
  .ia-button.disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  .ia-button.transparent {
    background-color: transparent;
  }
  
  .ia-button.slim {
    padding: 0;
  }

  .ia-button.primary {
    background-color: var(--primaryCTAFill);
    border-color: var(--primaryCTABorder);
  }

  .ia-button.cancel {
    background-color: var(--primaryErrorCTAFill);
    border-color: var(--primaryErrorCTABorder);
  }

  .ia-button.external {
    background: var(--secondaryCTAFill);
    border-color: var(--secondaryCTABorder);
  }
`])));var Fl,Lf=rt(6248);const Kc=(0,me.AH)(Fl||(Fl=(function(r,t){return t||(t=r.slice(0)),Object.freeze(Object.defineProperties(r,{raw:{value:Object.freeze(t)}}))})([`
    .sr-only {
      position: absolute !important;
      width: 1px !important;
      height: 1px !important;
      padding: 0 !important;
      margin: -1px !important;
      overflow: hidden !important;
      clip: rect(0 0 0 0) !important;
      white-space: nowrap !important;
      border: 0 !important;
    }
`])));function Jc(r){r.prototype&&(r=r.prototype.render());const t=r.strings[0];return(0,me.AH)(["data:image/svg+xml;base64,".concat(btoa(t.replace(/\n/g," ")))])}var Ul,Hl,ql,Wl,Vl,Gl,Xl,Zl,Yl,Kl,Jl,Ql,eu;function Un(r,t){return t||(t=r.slice(0)),Object.freeze(Object.defineProperties(r,{raw:{value:Object.freeze(t)}}))}const Rf=Jc(If),tu=Jc(Ld);class $f extends me.WF{static get properties(){return{results:{type:Array},query:{type:String},queryInProgress:{type:Boolean},renderHeader:{type:Boolean},renderSearchAllFiles:{type:Boolean},errorMessage:{type:String}}}constructor(){super(),this.results=[],this.query="",this.queryInProgress=!1,this.renderHeader=!1,this.renderSearchAllFiles=!1,this.errorMessage="",this.bindBookReaderListeners()}updated(){this.focusOnInputIfNecessary()}bindBookReaderListeners(){document.addEventListener("BookReader:SearchCallback",this.setResults.bind(this))}focusOnInputIfNecessary(){this.results.length||this.shadowRoot.querySelector("input[type='search']").focus()}setResults(t){let e=t.detail;this.results=e.results}setQuery(t){this.query=t.currentTarget.value,this.query||this.cancelSearch()}performSearch(t){t.preventDefault();const e=t.currentTarget.querySelector('input[type="search"]');e&&e.value&&this.dispatchEvent(new CustomEvent("bookSearchInitiated",{bubbles:!0,composed:!0,detail:{query:this.query}}))}selectResult(t){this.dispatchEvent(new CustomEvent("resultSelected",{bubbles:!0,composed:!0,detail:{match:t}})),this.dispatchEvent(new CustomEvent("closeMenu",{bubbles:!0,composed:!0}))}cancelSearch(){this.queryInProgress=!1,this.dispatchSearchCanceled()}dispatchSearchCanceled(){this.dispatchEvent(new Event("bookSearchCanceled"))}get resultsCount(){const t=this.results.length;return t?"".concat(t," result").concat(t>1?"s":""):me.s6}get headerSection(){const t=(0,me.qy)(Ul||(Ul=Un([`<header>
      <h3>Search inside</h3>
      `,`
    </header>`])),this.resultsCount?(0,me.qy)(Hl||(Hl=Un(["(",")"])),this.resultsCount):me.s6);return this.renderHeader?t:me.s6}get searchMultipleControls(){const t=(0,me.qy)(ql||(ql=Un([`
      <input name="all_files" id="all_files" type="checkbox" />
      <label class="checkbox" for="all_files">Search all files</label>
    `])));return this.renderSearchAllFiles?t:me.s6}get loadingIndicator(){return(0,me.qy)(Wl||(Wl=Un([`
      <div class="loading">
        <ia-activity-indicator mode="processing" aria-hidden="true" role="presentation"></ia-activity-indicator>
        <p>Searching</p>
        <button class="ia-button external cancel-search" @click=`,`>Cancel</button>
      </div>
    `])),this.cancelSearch)}get resultsSet(){return(0,me.qy)(Vl||(Vl=Un([`
    <nav aria-label="Search results">
      <div>
        `,`
        <a
          href="#"
          class="skip-link"
          @click=`,`
        >Skip to last result</a>
      </div>
      <ul class="results">
        `,`
      </ul>
        <a
          href="#"
          class="skip-link"
          @click=`,`
        >Skip to first result</a>
    </nav>
    `])),this.resultsCount,t=>{t.preventDefault(),this.shadowRoot.querySelector(".results li:last-child .result-item").focus()},this.results.map(t=>(0,me.qy)(Gl||(Gl=Un([`
            <li>
              <button class="result-item" @click=`,`>
                <span class="page-num">Page `,"</span> — <span lang=",">",`</span>
              </button>
            </li>
          `])),this.selectResult.bind(this,t),t.displayPageNumber,(0,Lf.J)(t.lang),Mf(t.html))),t=>{t.preventDefault(),this.shadowRoot.querySelector(".results li:first-child .result-item").focus()})}get setErrorMessage(){return(0,me.qy)(Xl||(Xl=Un([`
      <p class="error-message">`,`</p>
    `])),this.errorMessage)}render(){const t=!(this.queryInProgress||this.errorMessage||this.queryInProgress||this.results.length);return(0,me.qy)(Zl||(Zl=Un([`
      `,`
      <form action="" method="get" @submit=`,`>
        `,`
        <input
          type="search"
          name="query"
          id="br-search-input"
          @keyup=`,`
          @search=`,`
          .value=`,`
        />
        <label class="search-cta `,`" for="br-search-input">
          Please enter text to search for
        </label>
      </form>
      <div class="results-container" aria-live="polite">
        `,`
        `,`
        `,`
      </div>
    `])),this.headerSection,this.performSearch,this.searchMultipleControls,this.setQuery,this.setQuery,this.query,t?"":"sr-only",this.queryInProgress?this.loadingIndicator:me.s6,this.errorMessage?this.setErrorMessage:me.s6,this.results.length?this.resultsSet:me.s6)}static get styles(){const t=(0,me.AH)(Yl||(Yl=Un(["var(--searchResultText, #adaedc)"]))),e=(0,me.AH)(Kl||(Kl=Un(["var(--searchResultBg, #272958)"]))),n=(0,me.AH)(Jl||(Jl=Un(["var(--searchResultBorder, #adaedc)"]))),i=(0,me.AH)(Ql||(Ql=Un(["(--tertiaryBGColor, #333)"]))),l=(0,me.AH)(eu||(eu=Un([`
      :host {
        display: block;
        height: 100%;
        padding: 1.5rem 1rem 2rem 0;
        overflow-y: auto;
        font-size: 1.4rem;
        box-sizing: border-box;
      }

      .skip-link {
        position: absolute;
        left: -9999px;
      }
      .skip-link:focus {
        position: static;
        left: auto;
      }

      mark {
        padding: 0 .2rem;
        color: `,`;
        background: `,`;
        border: 1px solid `,`;
        border-radius: 2px;
      }

      h3 {
        padding: 0;
        margin: 0 1rem 0 0;
        font-size: 2rem;
      }

      header {
        display: flex;
        align-items: center;
        padding: 0 2rem 0 0;
      }
      header p {
        padding: 0;
        margin: 0;
        font-size: 1.2rem;
        font-weight: bold;
        font-style: italic;
      }

      form {
        padding: 0 0 1rem 0;
      }

      [type="checkbox"] {
        display: none;
      }

      label {
        display: block;
        text-align: center;
      }

      label.checkbox {
        padding-bottom: .5rem;
        font-size: 1.6rem;
        line-height: 150%;
        vertical-align: middle;
      }

      label.checkbox:after {
        display: inline-block;
        width: 14px;
        height: 14px;
        margin-left: .7rem;
        content: "";
        border-radius: 2px;
      }
      :checked + label.checkbox:after {
        background-image: url('`,`');
      }

      label.checkbox[for="all_files"]:after {
        background: `,` 50% 50% no-repeat;
        border: 1px solid var(--primaryTextColor);
      }

      [type="search"] {
        color: var(--primaryTextColor);
        border: 1px solid var(--primaryTextColor);
        -webkit-appearance: textfield;
        width: 100%;
        height: 3rem;
        padding: 0 10px;
        box-sizing: border-box;
        font: normal 1.6rem "Helvetica qNeue", Helvetica, Arial, sans-serif;
        border-radius: 1.5rem;
        background: transparent;
      }
      [type="search"]:focus {
        outline: none;
      }
      [type="search"]::-webkit-search-cancel-button {
        width: 18px;
        height: 18px;
        margin-right: -5px;
        -webkit-appearance: none;
        appearance: none;
        -webkit-mask: url('`,`') 0 0 no-repeat;
        mask: url('`,`') 0 0 no-repeat;
        -webkit-mask-size: 100%;
        mask-size: 100%;
        background: #fff;
      }

      .page-num {
        font-weight: bold;
        padding-bottom: 0;
      }

      .search-cta {
        padding: 10px 0;
        text-align: center;
        font-style: italic;
      }

      .results-container {
        padding-bottom: 2rem;
      }

      ul {
        padding: 0 0 2rem 0;
        margin: 0;
        list-style: none;
      }

      .result-item {
        cursor: pointer;
        margin-top: 8px;
        font-size: 12px;
        padding: 5px;
        border-radius: 4px;
        display: block;
        width: 100%;
        /* Reset button styles */
        background: none;
        border: none;
        text-align: left;
        font-family: inherit;
        transition: background-color 0.2s;
      }

      .result-item:hover {
        background-color: rgba(255, 255, 255, 0.1);
      }

      .loading {
        text-align: center;
      }

      .loading p {
        padding: 0 0 1rem 0;
        margin: 0;
        font-size: 1.2rem;
      }

      ia-activity-indicator {
        display: block;
        width: 40px;
        height: 40px;
        margin: 0 auto;
      }
    `])),t,e,n,Rf,i,tu,tu);return[Kc,Io,l]}}var nu,ru,iu,ou;function rs(r,t){return t||(t=r.slice(0)),Object.freeze(Object.defineProperties(r,{raw:{value:Object.freeze(t)}}))}customElements.define("ia-book-search-results",$f);let vn={query:"",results:[],resultsCount:0,queryInProgress:!1,errorMessage:""};class jf{constructor(t){let e=t.onProviderChange,n=t.bookreader;this.onBookSearchInitiated=this.onBookSearchInitiated.bind(this),this.onSearchStarted=this.onSearchStarted.bind(this),this.onSearchRequestError=this.onSearchRequestError.bind(this),this.onSearchResultsClicked=this.onSearchResultsClicked.bind(this),this.onSearchResultsChange=this.onSearchResultsChange.bind(this),this.onSearchResultsCleared=this.onSearchResultsCleared.bind(this),this.searchCanceledInMenu=this.searchCanceledInMenu.bind(this),this.bindEventListeners=this.bindEventListeners.bind(this),this.getMenuDetails=this.getMenuDetails.bind(this),this.getComponent=this.getComponent.bind(this),this.updateMenu=this.updateMenu.bind(this),this.onProviderChange=e,this.bookreader=n,this.icon=(0,me.qy)(nu||(nu=rs([`
      <ia-icon-search
        aria-hidden="true" role="presentation"
        style="width: var(--iconWidth); height: var(--iconHeight);"
      ></ia-icon-search>`]))),this.label="Search inside",this.menuDetails=this.getMenuDetails(),this.id="search",this.component=this.getComponent(),this.bindEventListeners()}getMenuDetails(){const t=vn,e=t.resultsCount,n=t.query;if(t.queryInProgress||!n)return me.s6;const i=e===1?"result":"results";return(0,me.qy)(ru||(ru=rs(["("," ",")"])),e,i)}bindEventListeners(){window.addEventListener("BookReader:SearchStarted",this.onSearchStarted),window.addEventListener("BookReader:SearchCallback",this.onSearchResultsChange),window.addEventListener("BookReader:SearchCallbackEmpty",t=>{this.onSearchRequestError(t,"noResults")}),window.addEventListener("BookReader:SearchCallbackNotIndexed",t=>{this.onSearchRequestError(t,"notIndexed")}),window.addEventListener("BookReader:SearchCallbackError",t=>{this.onSearchRequestError(t)}),window.addEventListener("BookReader:SearchResultsCleared",()=>{this.onSearchResultsCleared()}),window.addEventListener("BookReader:SearchCanceled",t=>{this.onSearchCanceled(t)})}onSearchCanceled(){vn={query:"",results:[],resultsCount:0,queryInProgress:!1,errorMessage:""},this.updateMenu({searchCanceled:!0}),this.bookreader.urlPlugin&&this.updateSearchInUrl()}onSearchStarted(t){const e=t.detail.props,n=e.term,i=n===void 0?"":n,l=e.instance;l&&(this.bookreader=l),vn.query=i,vn.results=[],vn.resultsCount=0,vn.queryInProgress=!0,vn.errorMessage="",this.updateMenu()}onBookSearchInitiated(t){let e=t.detail;vn.query=e.query,this.bookreader.search(vn.query)}onSearchRequestError(t){var e;let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"default";const i=t.detail.props,l=i.instance,u=i.results;l&&(this.bookreader=l);const h={noResults:"0 results",notIndexed:`This book hasn't been indexed for searching yet.  We've just started indexing it,
       so search should be available soon.  Please try again later.  Thanks!`,default:"Sorry, there was an error with your search.  Please try again."},v=(e=h[n])!==null&&e!==void 0?e:h.default;vn.query=u?.q||"",vn.results=[],vn.resultsCount=0,vn.queryInProgress=!1,vn.errorMessage=(0,me.qy)(iu||(iu=rs(['<p class="error">',"</p>"])),v),this.updateMenu()}onSearchResultsChange(t){let e=t.detail.props,n=e===void 0?{}:e;const i=n.instance,l=i===void 0?null:i,u=n.results,h=u===void 0?[]:u;l&&(this.bookreader=l);const v=h.matches||[],b=v.length,w=h.q;vn={results:v,resultsCount:b,query:w,queryInProgress:!1,errorMessage:""},this.updateMenu()}searchCanceledInMenu(){this.bookreader.plugins.search.cancelSearchRequest()}onSearchResultsCleared(){vn={query:"",results:[],resultsCount:0,queryInProgress:!1,errorMessage:""},this.updateMenu({openMenu:!1}),this.bookreader.plugins.search.searchView.clearSearchFieldAndResults(!1),this.bookreader.urlPlugin&&this.updateSearchInUrl()}updateSearchInUrl(){this.bookreader.urlPlugin&&(this.bookreader.urlPlugin.pullFromAddressBar(),vn.query?this.bookreader.urlPlugin.setUrlParam("q",vn.query):this.bookreader.urlPlugin.removeUrlParam("q"))}updateMenu(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};this.menuDetails=this.getMenuDetails(),this.component=this.getComponent(),this.onProviderChange(this.bookreader,t)}getComponent(){const t=vn,e=t.query,n=t.results,i=t.queryInProgress,l=t.errorMessage;return(0,me.qy)(ou||(ou=rs([`
    <ia-book-search-results
      .query=`,`
      .results=`,`
      .errorMessage=`,`
      ?queryInProgress=`,`
      ?renderSearchAllFiles=`,`
      @resultSelected=`,`
      @bookSearchInitiated=`,`
      @bookSearchResultsCleared=`,`
      @bookSearchCanceled=`,`
    ></ia-book-search-results>
  `])),e,n,l,i,!1,this.onSearchResultsClicked,this.onBookSearchInitiated,this.onSearchResultsCleared,this.searchCanceledInMenu)}onSearchResultsClicked(t){let e=t.detail;this.bookreader.plugins.search.jumpToMatch(e.match.matchIndex)}}var su,au,lu,uu,cu,du,hu,fu,pu,gu,mu,vu,bu;function or(r,t){return t||(t=r.slice(0)),Object.freeze(Object.defineProperties(r,{raw:{value:Object.freeze(t)}}))}class Bf extends me.WF{static get properties(){return{downloads:{type:Array},expiration:{type:Number},renderHeader:{type:Boolean},isBookProtected:{type:Boolean}}}constructor(){super(),this.downloads=[],this.expiration=0,this.renderHeader=!1,this.isBookProtected=!1}get formatsCount(){const t=this.downloads.length;return t?(0,me.qy)(su||(su=or(["<p>"," format","</p>"])),t,t>1?"s":""):(0,me.qy)(au||(au=or([""])))}get loanExpiryMessage(){return this.expiration?(0,me.qy)(lu||(lu=or(["<h2>These files will expire in "," days.</h2>"])),this.expiration):(0,me.qy)(uu||(uu=or([""])))}renderDownloadOptions(){return this.downloads.map(t=>(0,me.qy)(cu||(cu=or([`
        <li>
          <a class="ia-button link primary" href="`,'">Get ',`</a>
          `,`
        </li>
      `])),t.url,t.type,t.note?(0,me.qy)(du||(du=or(["<p>","</p>"])),t.note):(0,me.qy)(hu||(hu=or([""])))))}get hasLCPOption(){const t=/^(LCP)/g;return this.downloads.some(e=>{var n;return(n=e.type)===null||n===void 0?void 0:n.match(t)})}get header(){return this.renderHeader?(0,me.qy)(fu||(fu=or([`
      <header>
        <h3>Downloadable files</h3>
        `,`
      </header>
    `])),this.formatsCount):me.s6}get installLCPSoftwareMsg(){return(0,me.qy)(pu||(pu=or([`
    <p>For LCP downloads, make sure you have LCP software such as <a href="https://thorium.edrlab.org/" rel="noopener noreferrer nofollow" target="_blank">Thorium (desktop)</a>, <a href="https://apps.apple.com/us/app/cantook-by-aldiko/id1476410111" rel="noopener noreferrer nofollow" target="_blank">Cantook (iOS)</a> or <a href="https://play.google.com/store/apps/details?id=com.aldiko.android" rel="noopener noreferrer nofollow" target="_blank">Cantook (Android)</a> installed on your device.</p>
  `])))}render(){return(0,me.qy)(gu||(gu=or([`
      `,`
      `,`
      <ul>`,`</ul>
      `,`
    `])),this.header,this.loanExpiryMessage,this.renderDownloadOptions(),this.hasLCPOption?this.installLCPSoftwareMsg:me.s6)}static get styles(){const t=(0,me.AH)(mu||(mu=or([`
      :host {
        display: block;
        height: 100%;
        padding: 1.5rem 0;
        overflow-y: auto;
        font-size: 1.4rem;
        box-sizing: border-box;
      }

      a.close ia-icon {
        --iconWidth: 18px;
        --iconHeight: 18px;
      }
      a.close {
        justify-self: end;
      }

      header {
        display: flex;
        align-items: center;
        padding: 0 2rem;
      }
      header p {
        padding: 0;
        margin: 0;
        font-size: 1.2rem;
        font-weight: bold;
        font-style: italic;
      }
      header div {
        display: flex;
        align-items: baseline;
      }      

      h2 {
        font-size: 1.6rem;
      }

      h3 {
        padding: 0;
        margin: 0 1rem 0 0;
        font-size: 1.4rem;
      }

      ul {
        padding: 0;
        margin: 0;
        list-style: none;
      }

      p {
        margin: .3rem 0 0 0;
      }

      li,
      ul + p {
        padding-bottom: 1.2rem;
        font-size: 1.2rem;
        line-height: 140%;
      }
    `])));return[Io,t]}}function yu(r,t){(t==null||t>r.length)&&(t=r.length);for(var e=0,n=Array(t);e<t;e++)n[e]=r[e];return n}function wu(r,t){return t||(t=r.slice(0)),Object.freeze(Object.defineProperties(r,{raw:{value:Object.freeze(t)}}))}customElements.define("ia-book-downloads",Bf);const ku={pdf:{type:"Encrypted Adobe PDF",url:"#",note:"PDF files contain high quality images of pages."},lcppdf:{type:"Get LCP PDF",url:"#",note:"PDF files contain high quality images of pages."},lcpepub:{type:"Get LCP ePub",url:"#",note:"ePub files are smaller in size, but may contain errors."},epub:{type:"Encrypted Adobe ePub",url:"#",note:"ePub files are smaller in size, but may contain errors."}},Df={pdf:"PDF",epub:"ePub",lcppdf:"LCP PDF",lcpepub:"LCP ePub"};class Nf{constructor(t){var e;let n=t.bookreader;this.icon=(0,me.qy)(vu||(vu=wu(['<ia-icon-dl aria-hidden="true" role="presentation" style="width: var(--iconWidth); height: var(--iconHeight);"></ia-icon-dl>']))),this.label="Downloadable files",this.menuDetails="",this.downloads=[],this.id="downloads",this.component="",this.isBookProtected=(n==null||(e=n.options)===null||e===void 0?void 0:e.isProtected)||!1}update(t){this.computeAvailableTypes(t),this.component=this.menu,this.component.isBookProtected=this.isBookProtected;const e=this.downloads.length===1?"":"s";this.menuDetails="(".concat(this.downloads.length," format").concat(e,")")}computeAvailableTypes(){var t=this;const e=(arguments.length>0&&arguments[0]!==void 0?arguments[0]:[]).reduce(function(n){const i=(function(x,P){return(function(O,I){var R=O==null?null:typeof Symbol<"u"&&O[Symbol.iterator]||O["@@iterator"];if(Array.isArray(O)&&(R==null||R===(typeof Symbol<"u"&&[][Symbol.iterator])||R===[]["@@iterator"]))return O;if(R!=null){var B,z,W,K,F=[],$=!0,N=!1;try{if(W=(R=R.call(O)).next,I!==0)for(;!($=(B=W.call(R)).done)&&(F.push(B.value),F.length!==I);$=!0);}catch(V){N=!0,z=V}finally{try{if(!$&&R.return!=null&&(K=R.return(),Object(K)!==K))return}finally{if(N)throw z}}return F}})(x,P)||(function(O,I){if(O){if(typeof O=="string")return yu(O,I);var R={}.toString.call(O).slice(8,-1);return R==="Object"&&O.constructor&&(R=O.constructor.name),R==="Map"||R==="Set"?Array.from(O):R==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(R)?yu(O,I):void 0}})(x,P)||(function(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)})()})(arguments.length>1&&arguments[1]!==void 0?arguments[1]:[],2),l=i[0],u=l===void 0?"":l,h=i[1],v=h===void 0?"":h,b=u.toLowerCase(),w=ku[b]||null;if(w){const x=t.isBookProtected?ku[b].type:Df[b],P=Object.assign({},w,{url:v,type:x});n.push(P)}return n},[]);this.downloads=e}get menu(){return(0,me.qy)(bu||(bu=wu(["<ia-book-downloads .downloads=","></ia-book-downloads>"])),this.downloads)}}function xu(r,t){(t==null||t>r.length)&&(t=r.length);for(var e=0,n=Array(t);e<t;e++)n[e]=r[e];return n}const zf=(0,Cr.u$)(class extends Cr.WL{constructor(r){var t;if(super(r),r.type!==Cr.OA.ATTRIBUTE||r.name!=="class"||((t=r.strings)===null||t===void 0?void 0:t.length)>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(r){return" "+Object.keys(r).filter(t=>r[t]).join(" ")+" "}update(r,t){let e=(function(u,h){return(function(v,b){var w=v==null?null:typeof Symbol<"u"&&v[Symbol.iterator]||v["@@iterator"];if(Array.isArray(v)&&(w==null||w===(typeof Symbol<"u"&&[][Symbol.iterator])||w===[]["@@iterator"]))return v;if(w!=null){var x,P,O,I,R=[],B=!0,z=!1;try{if(O=(w=w.call(v)).next,b!==0)for(;!(B=(x=O.call(w)).done)&&(R.push(x.value),R.length!==b);B=!0);}catch(W){z=!0,P=W}finally{try{if(!B&&w.return!=null&&(I=w.return(),Object(I)!==I))return}finally{if(z)throw P}}return R}})(u,h)||(function(v,b){if(v){if(typeof v=="string")return xu(v,b);var w={}.toString.call(v).slice(8,-1);return w==="Object"&&v.constructor&&(w=v.constructor.name),w==="Map"||w==="Set"?Array.from(v):w==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(w)?xu(v,b):void 0}})(u,h)||(function(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)})()})(t,1)[0];var n,i;if(this.it===void 0){this.it=new Set,r.strings!==void 0&&(this.nt=new Set(r.strings.join(" ").split(/\s/).filter(u=>u!=="")));for(const u in e)e[u]&&!(!((n=this.nt)===null||n===void 0)&&n.has(u))&&this.it.add(u);return this.render(e)}const l=r.element.classList;this.it.forEach(u=>{u in e||(l.remove(u),this.it.delete(u))});for(const u in e){const h=!!e[u];h===this.it.has(u)||!((i=this.nt)===null||i===void 0)&&i.has(u)||(h?(l.add(u),this.it.add(u)):(l.remove(u),this.it.delete(u)))}return _o.c0}});var Sn=rt(5535);function Su(r,t){(t==null||t>r.length)&&(t=r.length);for(var e=0,n=Array(t);e<t;e++)n[e]=r[e];return n}const Cu=(r,t,e)=>{const n=new Map;for(let i=t;i<=e;i++)n.set(r[i],i);return n},Pa=(0,Cr.u$)(class extends Cr.WL{constructor(r){if(super(r),r.type!==Cr.OA.CHILD)throw Error("repeat() can only be used in text expressions")}ct(r,t,e){let n;e===void 0?e=t:t!==void 0&&(n=t);const i=[],l=[];let u=0;for(const h of r)i[u]=n?n(h,u):u,l[u]=e(h,u),u++;return{values:l,keys:i}}render(r,t,e){return this.ct(r,t,e).values}update(r,t){let e=(function(K,F){return(function($,N){var V=$==null?null:typeof Symbol<"u"&&$[Symbol.iterator]||$["@@iterator"];if(Array.isArray($)&&(V==null||V===(typeof Symbol<"u"&&[][Symbol.iterator])||V===[]["@@iterator"]))return $;if(V!=null){var G,ce,ge,p,ne=[],de=!0,se=!1;try{if(ge=(V=V.call($)).next,N!==0)for(;!(de=(G=ge.call(V)).done)&&(ne.push(G.value),ne.length!==N);de=!0);}catch(ee){se=!0,ce=ee}finally{try{if(!de&&V.return!=null&&(p=V.return(),Object(p)!==p))return}finally{if(se)throw ce}}return ne}})(K,F)||(function($,N){if($){if(typeof $=="string")return Su($,N);var V={}.toString.call($).slice(8,-1);return V==="Object"&&$.constructor&&(V=$.constructor.name),V==="Map"||V==="Set"?Array.from($):V==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(V)?Su($,N):void 0}})(K,F)||(function(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)})()})(t,3),n=e[0],i=e[1],l=e[2];var u;const h=(0,Sn.cN)(r),v=this.ct(n,i,l),b=v.values,w=v.keys;if(!Array.isArray(h))return this.ut=w,b;const x=(u=this.ut)!==null&&u!==void 0?u:this.ut=[],P=[];let O,I,R=0,B=h.length-1,z=0,W=b.length-1;for(;R<=B&&z<=W;)if(h[R]===null)R++;else if(h[B]===null)B--;else if(x[R]===w[z])P[z]=(0,Sn.lx)(h[R],b[z]),R++,z++;else if(x[B]===w[W])P[W]=(0,Sn.lx)(h[B],b[W]),B--,W--;else if(x[R]===w[W])P[W]=(0,Sn.lx)(h[R],b[W]),(0,Sn.Dx)(r,P[W+1],h[R]),R++,W--;else if(x[B]===w[z])P[z]=(0,Sn.lx)(h[B],b[z]),(0,Sn.Dx)(r,h[R],h[B]),B--,z++;else if(O===void 0&&(O=Cu(w,z,W),I=Cu(x,R,B)),O.has(x[R]))if(O.has(x[B])){const K=I.get(w[z]),F=K!==void 0?h[K]:null;if(F===null){const $=(0,Sn.Dx)(r,h[R]);(0,Sn.lx)($,b[z]),P[z]=$}else P[z]=(0,Sn.lx)(F,b[z]),(0,Sn.Dx)(r,h[R],F),h[K]=null;z++}else(0,Sn.KO)(h[B]),B--;else(0,Sn.KO)(h[R]),R++;for(;z<=W;){const K=(0,Sn.Dx)(r,P[W+1]);(0,Sn.lx)(K,b[z]),P[z++]=K}for(;R<=B;){const K=h[R++];K!==null&&(0,Sn.KO)(K)}return this.ut=w,(0,Sn.mY)(r,P),_o.c0}});var _u,Pu,Eu,Tu,Ou,Au,Mu;function di(r,t){return t||(t=r.slice(0)),Object.freeze(Object.defineProperties(r,{raw:{value:Object.freeze(t)}}))}const Qs=r=>"visualAdjustment".concat(r),ea={optionChange:Qs("OptionChanged"),zoomIn:Qs("ZoomIn"),zoomOut:Qs("ZoomOut")};class Ff extends me.WF{static get properties(){return{activeCount:{type:Number},options:{type:Array},renderHeader:{type:Boolean},showZoomControls:{type:Boolean}}}constructor(){super(),this.activeCount=0,this.options=[],this.renderHeader=!1,this.showZoomControls=!0}firstUpdated(){this.activeCount=this.activeOptions.length,this.emitOptionChangedEvent()}get activeOptions(){return this.options.reduce((t,e)=>e.active?[...t,e.id]:t,[])}prepareEventDetails(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:"";return{options:this.options,activeCount:this.activeCount,changedOptionId:t}}emitOptionChangedEvent(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:"";const e=this.prepareEventDetails(t);this.dispatchEvent(new CustomEvent(ea.optionChange,{bubbles:!0,composed:!0,detail:e}))}emitZoomIn(){this.dispatchEvent(new CustomEvent(ea.zoomIn))}emitZoomOut(){this.dispatchEvent(new CustomEvent(ea.zoomOut))}changeActiveStateFor(t){const e=[...this.options],n=e.find(i=>i.id===t);if(n.active=!n.active,this.options=e,this.activeCount=this.activeOptions.length,this.emitOptionChangedEvent(n.id),n.active&&n.value!==void 0){const i=this.shadowRoot.querySelector('input[name="'.concat(n.id,'_range"]'));requestAnimationFrame(()=>{i?.focus()})}}setRangeValue(t,e){const n=[...this.options];n.find(i=>i.id===t).value=e,this.options=[...n]}rangeSlider(t){return(0,me.qy)(_u||(_u=di([`
      <label class=`,`>
        <span class="sr-only">`,`</span>
        <input
          type="range"
          name="`,`_range"
          min=`,`
          max=`,`
          step=`,`
          .value=`,`
          aria-valuetext=`,`
          @input=`,`
          @change=`,`
        />
        <span aria-hidden="true">`,`%</span>
      </label>
    `])),"range".concat(t.active?" visible":""),t.name,t.id,t.min||0,t.max||100,t.step||1,t.value,"".concat(t.value,"%"),e=>this.setRangeValue(t.id,e.target.value),()=>this.emitOptionChangedEvent(),t.value)}adjustmentCheckbox(t){return(0,me.qy)(Pu||(Pu=di([`
      <div
        class="adjustment-option `,`">
        <label class="checkbox-label">
          `,`
          <input
            type="checkbox"
            @change=`,`
            ?checked=`,`
          />
        </label>
        `,`
      </div>
    `])),zf({active:t.active,"has-range":t.value!==void 0}),t.name,()=>this.changeActiveStateFor(t.id),t.active,t.value!==void 0?this.rangeSlider(t):me.s6)}get headerSection(){const t=this.activeCount?(0,me.qy)(Eu||(Eu=di(["<p>("," active)</p>"])),this.activeCount):me.s6,e=(0,me.qy)(Tu||(Tu=di([`<header>
      <h3>Visual adjustments</h3>
      `,`
    </header>`])),t);return this.renderHeader?e:me.s6}get zoomControls(){return(0,me.qy)(Ou||(Ou=di([`
      <h4>Adjust zoom</h4>
      <button class="zoom_out" @click=`,` title="Zoom out" aria-label="Zoom out">
        <ia-icon-magnify-minus aria-hidden="true" role="presentation"></ia-icon-magnify-minus>
      </button>
      <button class="zoom_in" @click=`,` title="Zoom in" aria-label="Zoom in">
        <ia-icon-magnify-plus aria-hidden="true" role="presentation"></ia-icon-magnify-plus>
      </button>
    `])),this.emitZoomOut,this.emitZoomIn)}render(){return(0,me.qy)(Au||(Au=di([`
      `,`
      `,`
      `,`
    `])),this.headerSection,Pa(this.options,t=>t.id,this.adjustmentCheckbox.bind(this)),this.showZoomControls?this.zoomControls:me.s6)}static get styles(){const t=(0,me.AH)(Mu||(Mu=di([`
    :host {
      display: block;
      height: 100%;
      overflow-y: auto;
      font-size: 1.4rem;
      box-sizing: border-box;
      padding: 10px 10px 0 0;
    }

    header {
      display: flex;
      align-items: baseline;
    }

    h3 {
      padding: 0;
      margin: 0 1rem 0 0;
      font-size: 1.6rem;
    }

    header p {
      padding: 0;
      margin: 0;
      font-size: 1.2rem;
      font-weight: bold;
      font-style: italic;
    }

    .adjustment-option {
      border: 2px solid transparent;
      border-radius: 4px;
      margin-bottom: 4px;
    }
    .adjustment-option.has-range.active {
      border: 2px solid rgba(255, 255, 255, 0.2);
    }

    .checkbox-label {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 1.4rem;
      font-weight: bold;
      cursor: pointer;
      padding: 6px 8px;
      transition: background-color 0.2s;
      border-radius: inherit;
    }
    .checkbox-label:hover {
      background-color: rgba(255, 255, 255, 0.1);
    }
    .adjustment-option.has-range.active > .checkbox-label {
      border-radius: 4px 4px 0 0;
    }

    [type="checkbox"] {
      transform: scale(1.5);
    }

    .range {
      display: none;
      padding: 10px;
      align-items: center;
      gap: 10px;
    }
    .range.visible {
      display: flex;
    }
    .range input[type="range"] {
      flex: 1;
    }

    h4 {
      padding: 1rem 0;
      margin: 0;
      font-size: 1.4rem;
    }

    button {
      -webkit-appearance: none;
      appearance: none;
      border: none;
      background: transparent;
      cursor: pointer;
      --iconFillColor: var(--primaryTextColor);
      --iconStrokeColor: var(--primaryTextColor);
      height: 4rem;
      width: 4rem;
      transition: background-color 0.2s;
      border-radius: 4px;
    }

    button:hover {
      background-color: rgba(255, 255, 255, 0.1);
    }
    `])));return[Kc,t]}}var Iu,Lu;function Ru(r,t){return t||(t=r.slice(0)),Object.freeze(Object.defineProperties(r,{raw:{value:Object.freeze(t)}}))}customElements.define("ia-book-visual-adjustments",Ff);const Uf=[{id:"brightness",name:"Adjust brightness",active:!1,min:0,max:200,step:1,value:120},{id:"contrast",name:"Adjust contrast",active:!1,min:0,max:200,step:1,value:120},{id:"invert",name:"Invert colors (dark mode)",active:!1},{id:"grayscale",name:"Convert to grayscale",active:!1}];class Hf{constructor(t){let e=t.onProviderChange,n=t.bookreader;this.onProviderChange=e,this.bookContainer=n.refs.$brContainer,this.bookreader=n,this.onAdjustmentChange=this.onAdjustmentChange.bind(this),this.optionUpdateComplete=this.optionUpdateComplete.bind(this),this.updateOptionsCount=this.updateOptionsCount.bind(this),this.onZoomIn=this.onZoomIn.bind(this),this.onZoomOut=this.onZoomOut.bind(this),this.activeCount=0,this.icon=(0,me.qy)(Iu||(Iu=Ru(['<ia-icon-visual-adjustment aria-hidden="true" role="presentation" style="width: var(--iconWidth); height: var(--iconHeight);"></ia-icon-visual-adjustment>']))),this.label="Visual Adjustments",this.menuDetails=this.updateOptionsCount(),this.id="visualAdjustments",this.component=(0,me.qy)(Lu||(Lu=Ru([`
      <ia-book-visual-adjustments
        .options=`,`
        @visualAdjustmentOptionChanged=`,`
        @visualAdjustmentZoomIn=`,`
        @visualAdjustmentZoomOut=`,`
      ></ia-book-visual-adjustments>
    `])),Uf,this.onAdjustmentChange,this.onZoomIn,this.onZoomOut)}onZoomIn(){this.bookreader.zoom(1)}onZoomOut(){this.bookreader.zoom(-1)}onAdjustmentChange(t){const e=t.detail,n={brightness:l=>"brightness(".concat(l,"%)"),contrast:l=>"contrast(".concat(l,"%)"),grayscale:()=>"grayscale(100%)",invert:()=>"invert(100%)"},i=e.options.reduce((l,u)=>{const h="".concat(u.active?n[u.id](u.value):"");return h?[...l,h]:l},[]).join(" ");this.bookContainer.css("filter",i),this.optionUpdateComplete(t)}optionUpdateComplete(t){this.activeCount=t.detail.activeCount,this.updateOptionsCount(t),this.onProviderChange()}updateOptionsCount(){this.menuDetails="(".concat(this.activeCount," active)")}}var $u,ju,Bu,Du,Nu,zu,Fu,Uu,Hu,qu,Wu,Vu,Gu,Xu;function Zu(r,t){return t||(t=r.slice(0)),Object.freeze(Object.defineProperties(r,{raw:{value:Object.freeze(t)}}))}class qf extends me.WF{static get styles(){return(0,me.AH)($u||($u=Zu([`
      div {
        display: flex;
        justify-content: center;
        padding-top: 2rem;
      }

      button {
        appearance: none;
        padding: 0.5rem 1rem;
        margin: 0 .5rem;
        box-sizing: border-box;
        font: 1.3rem "Helvetica Neue", Helvetica, Arial, sans-serif;
        color: var(--primaryTextColor);
        border: none;
        border-radius: 4px;
        cursor: pointer;
        background: var(--primaryCTAFill);
      }

      .delete {
        background: var(--primaryErrorCTAFill);
      }
    `])))}static get properties(){return{cancelAction:{type:Function},deleteAction:{type:Function},pageID:{type:String}}}render(){return(0,me.qy)(ju||(ju=Zu([`
      <div>
        <button class="delete" @click=`,`>Delete</button>
        <button @click=`,`>Cancel</button>
      </div>
    `])),()=>this.deleteAction({detail:{id:"".concat(this.pageID)}}),()=>this.cancelAction())}}function Yu(r,t){return t||(t=r.slice(0)),Object.freeze(Object.defineProperties(r,{raw:{value:Object.freeze(t)}}))}customElements.define("delete-modal-actions",qf);class Wf extends me.WF{static get styles(){return(0,me.AH)(Bu||(Bu=Yu([`
      button {
        -webkit-appearance: none;
        appearance: none;
        outline: 0;
        border: none;
        padding: 0;
        height: 4rem;
        width: 4rem;
        background: transparent;
        cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' height='24' viewBox='0 0 16 24' width='16'%3E%3Cg fill='%23333' fill-rule='evenodd'%3E%3Cpath d='m15 0c.5522847 0 1 .44771525 1 1v23l-8-5.4545455-8 5.4545455v-23c0-.55228475.44771525-1 1-1zm-2 2h-10c-.51283584 0-.93550716.38604019-.99327227.88337887l-.00672773.11662113v18l6-4.3181818 6 4.3181818v-18c0-.51283584-.3860402-.93550716-.8833789-.99327227z'/%3E%3Cpath d='m8.75 6v2.25h2.25v1.5h-2.25v2.25h-1.5v-2.25h-2.25v-1.5h2.25v-2.25z' fill-rule='nonzero'/%3E%3C/g%3E%3C/svg%3E"), pointer;
        position: relative;
      }
      button > * {
        display: block;
        position: absolute;
        top: 0.2rem;
      }
      button.left > * {
        left: 0.2rem;
      }

      button.right > * {
        right: 0.2rem;
      }
    `])))}static get properties(){return{side:{type:String},state:{type:String}}}constructor(){super(),this.state="hollow",this.side=void 0}handleClick(t){t.preventDefault(),this.dispatchEvent(new CustomEvent("bookmarkButtonClicked"))}get title(){return"".concat(this.state==="hollow"?"Add":"Remove"," bookmark")}render(){const t=this.side||"right";return(0,me.qy)(Du||(Du=Yu([`
      <button title=`," @click="," class=",`>
        <icon-bookmark state=`,` aria-hidden="true"></icon-bookmark>
      </button>
    `])),this.title,this.handleClick,t,this.state)}}customElements.define("bookmark-button",Wf);class Vf extends me.WF{static get properties(){return{url:{type:String}}}static get styles(){return Io}constructor(){super(),this.url="https://archive.org/account/login"}render(){return(0,me.qy)(Nu||(Nu=(function(t,e){return e||(e=t.slice(0)),Object.freeze(Object.defineProperties(t,{raw:{value:Object.freeze(e)}}))})([`
      <p>A free account is required to save and access bookmarks.</p>
      <a class="ia-button link primary" href="`,`">Log in</a>
    `])),this.url)}}function Ku(r,t){var e=Object.keys(r);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(r);t&&(n=n.filter(function(i){return Object.getOwnPropertyDescriptor(r,i).enumerable})),e.push.apply(e,n)}return e}function ji(r){for(var t=1;t<arguments.length;t++){var e=arguments[t]!=null?arguments[t]:{};t%2?Ku(Object(e),!0).forEach(function(n){Gf(r,n,e[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(r,Object.getOwnPropertyDescriptors(e)):Ku(Object(e)).forEach(function(n){Object.defineProperty(r,n,Object.getOwnPropertyDescriptor(e,n))})}return r}function Gf(r,t,e){return(t=(function(n){var i=(function(l){if(typeof l!="object"||!l)return l;var u;if(typeof Symbol<"u"&&(u=l[Symbol.toPrimitive])!==void 0){var h=u.call(l,"string");if(typeof h!="object")return h;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(l)})(n);return typeof i=="symbol"?i:i+""})(t))in r?Object.defineProperty(r,t,{value:e,enumerable:!0,configurable:!0,writable:!0}):r[t]=e,r}function xr(r,t){return t||(t=r.slice(0)),Object.freeze(Object.defineProperties(r,{raw:{value:Object.freeze(t)}}))}customElements.define("bookmarks-login",Vf);const Xf={endpoint:"/services/bookmarks.php",headers:{"Content-Type":"application/json"},delete(r){return fetch("".concat(this.endpoint,"?identifier=").concat(this.identifier,"&page_num=").concat(r),{credentials:"same-origin",method:"DELETE",headers:this.headers})},get(r){return fetch("".concat(this.endpoint,"?identifier=").concat(this.identifier,"&page_num=").concat(r),{credentials:"same-origin",method:"GET",headers:this.headers})},getAll(){return fetch("".concat(this.endpoint,"?identifier=").concat(this.identifier),{credentials:"same-origin",method:"GET",headers:this.headers})},post(r){return this.sendBookmarkData(r,"POST")},put(r){return this.sendBookmarkData(r,"POST")},sendBookmarkData(r,t){const e={note:r.note,color:r.color};return fetch("".concat(this.endpoint,"?identifier=").concat(this.identifier,"&page_num=").concat(r.id),{credentials:"same-origin",method:t,headers:this.headers,body:JSON.stringify({notes:e})})}};class Ea extends me.WF{static get properties(){return{activeBookmarkID:{type:String},bookmarks:{type:Array},bookreader:{type:Object},displayMode:{type:String},editedBookmark:{type:Object},deleteModalConfig:{type:Object},modal:{attribute:!1},loginOptions:{type:Object,attribute:!1}}}static get styles(){const t=(0,me.AH)(zu||(zu=xr([`
      .bookmarks {
        height: 100%;
        overflow: hidden;
        padding-bottom: 20px;
      }

      .list ia-bookmark-edit {
        display: none;
      }

      .edit ia-bookmarks-list {
        display: none;
      }
    `])));return[Io,t]}static formatPage(t){return isNaN(+t)?"(".concat(t.replace(/\D/g,""),")"):t}constructor(){super(),this.bookmarks=[],this.bookreader={},this.editedBookmark={},this.modal=void 0,this.loginOptions={loginClicked:()=>{},loginUrl:""},this.displayMode="bookmarks",this.bookmarkColors=[{id:0,className:"red"},{id:1,className:"blue"},{id:2,className:"green"}],this.defaultColor=this.bookmarkColors[0],this.api=Xf,this.deleteModalConfig=new xa({title:"Delete Bookmark",headline:"This bookmark contains a note. Deleting it will permanently delete the note. Are you sure?",headerColor:"#194880"})}updated(t){t.has("displayMode")&&this.updateDisplay(),this.emitBookmarksChanged()}setup(){this.api.identifier=this.getIdentifier(),this.displayMode!=="login"&&(this.fetchUserBookmarks(),this.setBREventListeners())}getIdentifier(){return this.bookreader.bookId!==this.bookreader.subPrefix?"".concat(this.bookreader.bookId,"/").concat(this.bookreader.subPrefix):this.bookreader.bookId}updateDisplay(){this.displayMode==="bookmarks"&&this.fetchUserBookmarks()}async fetchUserBookmarks(){this.api.identifier&&(await this.fetchBookmarks(),this.initializeBookmarks())}setBREventListeners(){["3PageViewSelected"].forEach(t=>{window.addEventListener("BookReader:".concat(t),e=>{setTimeout(()=>{this.renderBookmarkButtons()},100)})}),["pageChanged","1PageViewSelected","2PageViewSelected"].forEach(t=>{window.addEventListener("BookReader:".concat(t),e=>{setTimeout(()=>{this.renderBookmarkButtons(),this.markActiveBookmark()},100)})}),["zoomOut","zoomIn","resize"].forEach(t=>{window.addEventListener("BookReader:".concat(t),()=>{this.renderBookmarkButtons()})})}initializeBookmarks(){this.renderBookmarkButtons(),this.markActiveBookmark(!0),this.emitBookmarksChanged()}formatBookmark(t){let e=t.leafNum,n=e===void 0?"":e,i=t.notes,l=i===void 0?{}:i;const u=l.note,h=u===void 0?"":u,v=l.color,b={note:h,color:this.getBookmarkColor(v)?v:this.defaultColor.id},w=Ea.formatPage(this.bookreader.book.getPageNum(n)),x=this.bookreader.book.getPageURI("".concat(n).replace(/\D/g,""),32);return ji(ji({},b),{},{id:n,leafNum:n,page:w,thumbnail:x})}async fetchBookmarks(){const t=await this.api.getAll().then(x=>x.text());let e;try{e=JSON.parse(t)}catch(x){e={error:x.message}}const n=e,i=n.success,l=n.error,u=l===void 0?"Something happened while fetching bookmarks.":l,h=n.value,v=h===void 0?[]:h;var b;i||(b=console)===null||b===void 0||b.warn("Error fetching bookmarks",u);const w={};return Object.keys(v).forEach(x=>{const P=v[x],O=parseInt(x,10),I=this.formatBookmark(ji(ji({},P),{},{leafNum:O}));w[x]=I}),this.bookmarks=w,w}emitBookmarksChanged(){this.dispatchEvent(new CustomEvent("bookmarksChanged",{bubbles:!0,composed:!0,detail:{bookmarks:this.bookmarks}}))}emitBookmarkButtonClicked(){this.dispatchEvent(new CustomEvent("bookmarkButtonClicked",{bubbles:!0,composed:!0,detail:{editedBookmark:this.editedBookmark}}))}bookmarkButtonClicked(t){this.getBookmark(t)?this.confirmDeletion(t):this.createBookmark(t)}renderBookmarkButtons(){this.bookreader.$(".BRpagecontainer").not(".BRemptypage").get().forEach(t=>{const e=t.querySelector(".bookmark-button");e&&e.remove();const n=+t.classList.value.match(/pagediv\d+/)[0].replace(/\D/g,""),i=this.getBookmark(n),l=i?"filled":"hollow";if(!this.bookreader.book.getPage(n).isViewable)return;const u=document.createElement("div");["mousedown","mouseup"].forEach(v=>{u.addEventListener(v,b=>b.stopPropagation())}),u.classList.add("bookmark-button",l),i&&u.classList.add(this.getBookmarkColor(i.color));const h=t.getAttribute("data-side")==="L"&&this.bookreader.mode===this.bookreader.constMode2up?"left":"right";(0,me.XX)((0,me.qy)(Fu||(Fu=xr([`
        <bookmark-button
          @bookmarkButtonClicked=`,`
          state=`,`
          side=`,`
        ></bookmark-button>`])),()=>this.bookmarkButtonClicked(n),l,h),u),t.appendChild(u)})}markActiveBookmark(){let t=arguments.length>0&&arguments[0]!==void 0&&arguments[0];const e=this.bookreader,n=e.mode,i=e.constMode2up,l=e.constModeThumb,u=this.bookreader.currentIndex();if(n===l){const h=this.bookmarks[u];return void(t&&h&&(this.activeBookmarkID=u))}n===i&&this.bookreader.displayedIndices.includes(+this.activeBookmarkID)||(this.bookmarks[u]?this.activeBookmarkID=u:this.activeBookmarkID="")}bookmarkEdited(t){let e=t.detail;const n=e.bookmark.id===this.editedBookmark.id;this.editedBookmark=n?{}:e.bookmark}getBookmark(t){return this.bookmarks[t]}getBookmarkColor(t){var e;return(e=this.bookmarkColors.find(n=>n.id===t))===null||e===void 0?void 0:e.className}addBookmark(){let t=this.bookreader.currentIndex();if(this.bookreader.mode===this.bookreader.constMode2up){const e=this.bookreader.displayedIndices;t=e[e.length-1]}this.createBookmark(t)}createBookmark(t){const e=this.getBookmark(t);if(e)return this.bookmarkEdited({detail:{bookmark:e}}),void this.emitBookmarkButtonClicked();this.editedBookmark=this.formatBookmark({leafNum:t}),this.api.post(this.editedBookmark),this.bookmarks[t]=this.editedBookmark,this.activeBookmarkID=t,this.disableAddBookmarkButton=!0,this.renderBookmarkButtons(),this.emitBookmarkButtonClicked()}bookmarkSelected(t){const e=t.detail.bookmark.leafNum;this.bookreader.jumpToPage("".concat(this.bookreader.book.getPageNum("".concat(e).replace(/\D/g,"")))),this.activeBookmarkID=e}saveBookmark(t){let e=t.detail;const n=this.bookmarks[e.bookmark.id];Object.assign(n,e.bookmark),this.api.put(n),this.editedBookmark={},this.renderBookmarkButtons()}confirmDeletion(t){this.getBookmark(t).note?this.displayDeletionModal(t):this.deleteBookmark({detail:{id:"".concat(t)}})}displayDeletionModal(t){const e=(0,me.qy)(Uu||(Uu=xr([`
      <delete-modal-actions
        .deleteAction=`,`
        .cancelAction=`,`
        .pageID=`,`
      ></delete-modal-actions>
    `])),()=>this.deleteBookmark({detail:{id:"".concat(t)}}),()=>this.modal.closeModal(),t);this.modal.showModal({config:this.deleteModalConfig,customModalContent:e})}deleteBookmark(t){let e=t.detail;const n=e.id,i=this.bookmarks;delete i[n],this.bookmarks=ji({},i),this.api.delete(e.id),this.editedBookmark={},this.modal.closeModal(),this.renderBookmarkButtons()}get shouldEnableAddBookmarkButton(){const t=this.bookreader.mode===this.bookreader.constMode2up?this.bookreader.displayedIndices[this.bookreader.displayedIndices.length-1]:this.bookreader.currentIndex();return!!this.getBookmark(t)}get allowAddingBookmark(){return this.bookreader.mode!==this.bookreader.constModeThumb}get addBookmarkButton(){return(0,me.qy)(Hu||(Hu=xr([`
      <button
        class="ia-button primary"
        ?disabled=`,`
        @click=`,`>
        Add bookmark
      </button>
    `])),this.shouldEnableAddBookmarkButton,this.addBookmark)}get bookmarksList(){return(0,me.qy)(qu||(qu=xr([`
      <ia-bookmarks-list
        @bookmarkEdited=`,`
        @bookmarkSelected=`,`
        @saveBookmark=`,`
        @deleteBookmark=`,`
        .editedBookmark=`,`
        .bookmarks=`,`
        .activeBookmarkID=`,`
        .bookmarkColors=`,`
        .defaultBookmarkColor=`,`>
      </ia-bookmarks-list>
    `])),this.bookmarkEdited,this.bookmarkSelected,this.saveBookmark,this.deleteBookmark,this.editedBookmark,ji({},this.bookmarks),this.activeBookmarkID,this.bookmarkColors,this.defaultColor)}get bookmarkHelperMessage(){return(0,me.qy)(Wu||(Wu=xr(["<p>Please use 1up or 2up view modes to add bookmark.</p>"])))}render(){const t=(0,me.qy)(Vu||(Vu=xr([`
      `,`
      `,`
    `])),this.bookmarksList,this.allowAddingBookmark?this.addBookmarkButton:this.bookmarkHelperMessage);return(0,me.qy)(Gu||(Gu=xr([`
      <section class="bookmarks">
      `,`
      </section>
    `])),this.displayMode==="login"?(0,me.qy)(Xu||(Xu=xr([`<bookmarks-login
        @click=`,`
        .url=`,"></bookmarks-login>"])),()=>this.loginOptions.loginClicked(),this.loginOptions.loginUrl):t)}}var Ju;customElements.define("ia-bookmarks",Ea);const Qc=(0,me.AH)(Ju||(Ju=(function(r,t){return t||(t=r.slice(0)),Object.freeze(Object.defineProperties(r,{raw:{value:Object.freeze(t)}}))})([`
  .blue {
    --iconFillColor: var(--blueBookmarkColor, #0023f5);
  }

  .red {
    --iconFillColor: var(--redBookmarkColor, #eb3223);
  }

  .green {
    --iconFillColor: var(--greenBookmarkColor, #75ef4c);
  }
`])));var Qu,ec,tc,nc,rc,ic,oc,sc,ac,lc,uc,cc,dc,hc,fc,pc,gc;function wo(r,t){return t||(t=r.slice(0)),Object.freeze(Object.defineProperties(r,{raw:{value:Object.freeze(t)}}))}class Ta extends me.WF{static get properties(){return{bookmark:{type:Object},bookmarkColors:{type:Array},renderHeader:{type:Boolean},showBookmark:{type:Boolean}}}constructor(){super(),this.bookmark={},this.bookmarkColors=[],this.renderHeader=!1,this.showBookmark=!0}emitSaveEvent(t){t.preventDefault(),this.dispatchEvent(new CustomEvent("saveBookmark",{detail:{bookmark:this.bookmark}}))}emitDeleteEvent(){this.dispatchEvent(new CustomEvent("deleteBookmark",{detail:{id:this.bookmark.id}}))}emitColorChangedEvent(t){this.dispatchEvent(new CustomEvent("bookmarkColorChanged",{detail:{bookmarkId:this.bookmark.id,colorId:t}}))}changeColorTo(t){this.bookmark.color=t,this.emitColorChangedEvent(t)}updateNote(t){this.bookmark.note=t.currentTarget.value}static get headerSection(){return(0,me.qy)(Qu||(Qu=wo([`<header>
      <h3>Edit Bookmark</h3>
    </header>`])))}bookmarkColor(t){return(0,me.qy)(ec||(ec=wo([`
      <div class="color-option">
        <input type="radio" name="color" id="color_`,'" .value='," @change="," ?checked=",`>
        <label for="color_`,'" title=',`>
          <icon-bookmark class=`,` aria-hidden="true"></icon-bookmark>
        </label>
      </div>
    `])),t.id,t.id,()=>this.changeColorTo(t.id),this.bookmark.color===t.id,t.id,t.className,t.className)}get bookmarkTemplate(){return(0,me.qy)(tc||(tc=wo([`
      <div class="bookmark">
        <img src=`,` />
        <h4>Page `,`</h4>
      </div>
    `])),this.bookmark.thumbnail,this.bookmark.page)}render(){return(0,me.qy)(nc||(nc=wo([`
      `,`
      `,`
      <form action="" method="put" @submit=`,`>
        <label for="note">Note <small>(optional)</small></label>
        <textarea rows="4" cols="80" name="note" id="note" @change=`,">",`</textarea>
        <fieldset>
          <legend>Bookmark color</legend>
          <div class="color-options">
            `,`
          </div>
        </fieldset>
        <div class="actions">
          <button type="button" class="ia-button cancel" @click=`,`>Delete</button>
          <input class="ia-button" type="submit" value="Save">
        </div>
      </form>
    `])),this.renderHeader?Ta.headerSection:me.s6,this.showBookmark?this.bookmarkTemplate:me.s6,this.emitSaveEvent,this.updateNote,this.bookmark.note,Pa(this.bookmarkColors,t=>t.id,this.bookmarkColor.bind(this)),this.emitDeleteEvent)}static get styles(){const t=(0,me.AH)(rc||(rc=wo([`
    :host {
      display: block;
      padding: 0 1rem 2rem 1rem;
      color: var(--primaryTextColor);
    }

    small {
      font-style: italic;
    }

    .bookmark {
      display: grid;
      grid-template-columns: 37px 1fr;
      grid-gap: 0 1rem;
      align-items: center;
    }

    h4 {
      margin: 0;
      font-size: 1.4rem;
    }

    fieldset {
      padding: 0;
      border: none;
    }

    label, legend {
      display: block;
      font-weight: bold;
    }

    p {
      padding: 0;
      margin: .5rem 0;
      font-size: 1.2rem;
      line-height: 120%;
    }

    textarea {
      width: 100%;
      margin-bottom: 2rem;
      box-sizing: border-box;
      font: normal 1.4rem "Helvetica Neue", Helvetica, Arial, sans-serif;
      resize: vertical;
    }

    .color-options {
      display: flex;
      gap: 10px;
    }

    .color-option {
      position: relative;
    }

    .color-option input {
      position: absolute;
      opacity: 0;
      width: 0;
      height: 0;
      pointer-events: none;
    }

    .color-option label {
      display: block;
      min-width: 50px;
      padding-top: .4rem;
      text-align: center;
      border: 1px solid transparent;
      border-radius: 4px;
      cursor: pointer;
    }

    .color-option input:checked + label {
      border-color: var(--primaryTextColor);
    }

    .color-option input:focus + label {
      outline: 2px solid currentColor;
      outline-offset: 2px;
    }

    .color-option input:focus:not(:focus-visible) + label {
      outline: none;
    }

    input[type="submit"] {
      background: var(--primaryCTAFill);
      border-color: var(--primaryCTABorder);
    }

    button {
      background: var(--primaryErrorCTAFill);
      border-color: var(--primaryErrorCTABorder);
    }

    .button {
      -webkit-appearance: none;
      appearance: none;
      padding: .5rem 1rem;
      box-sizing: border-box;
      color: var(--primaryTextColor);
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }

    .actions {
      margin-top: 20px;
      display: grid;
      grid-template-columns: auto auto;
      grid-gap: 0 1rem;
      justify-items: stretch;
    }
    `])));return[Io,Qc,t]}}function Nr(r,t){return t||(t=r.slice(0)),Object.freeze(Object.defineProperties(r,{raw:{value:Object.freeze(t)}}))}customElements.define("ia-bookmark-edit",Ta),rt(790);class Zf extends me.WF{static get properties(){return{activeBookmarkID:{type:Number},bookmarkColors:{type:Array},defaultBookmarkColor:{type:Object},bookmarks:{type:Object},editedBookmark:{type:Object},renderHeader:{type:Boolean}}}constructor(){super(),this.activeBookmarkID=void 0,this.bookmarkColors=[],this.defaultBookmarkColor={},this.bookmarks={},this.editedBookmark={},this.renderHeader=!1}emitEditEvent(t,e){this.dispatchEvent(new CustomEvent("bookmarkEdited",{detail:{bookmark:e}}))}emitSelectedEvent(t){this.activeBookmarkID=t.id,this.dispatchEvent(new CustomEvent("bookmarkSelected",{detail:{bookmark:t}}))}emitSaveBookmark(t){this.dispatchEvent(new CustomEvent("saveBookmark",{detail:{bookmark:t}}))}emitDeleteBookmark(t){this.dispatchEvent(new CustomEvent("deleteBookmark",{detail:{id:t}}))}emitBookmarkColorChanged(t){let e=t.detail;const n=e.bookmarkId,i=e.colorId;this.dispatchEvent(new CustomEvent("bookmarkColorChanged",{detail:{bookmarkId:n,colorId:i}}))}emitAddBookmark(){this.dispatchEvent(new CustomEvent("addBookmark"))}editBookmark(t,e){this.emitEditEvent(t,e),this.editedBookmark=this.editedBookmark===e?{}:e}saveBookmark(t){const e=t.detail.bookmark;this.editedBookmark={},this.emitSaveBookmark(e)}deleteBookmark(t){const e=t.detail.id;this.editedBookmark={},this.emitDeleteBookmark(e)}bookmarkColorInfo(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return this.bookmarkColors.find(e=>e?.id===t)}bookmarkItem(t){const e=this.editedBookmark.id===t.id,n=this.bookmarkColorInfo(t.color).className,i=t.id===this.activeBookmarkID?"active":"";return(0,me.qy)(ic||(ic=Nr([`
      <li data-pageIndex=`,`>
        <div class="separator"></div>
        <div class="bookmark-card `,`">
          <div class="bookmark-header" @click=`,`>
            <button>
              <icon-bookmark class=`,' aria-label="',` bookmark"></icon-bookmark>
              <span> Page `,`</span>
            </button>
            <button
              class="edit"
              @click=`,`
              title="Edit this bookmark"
              aria-expanded=`,`
            >
              <ia-icon-edit-pencil aria-hidden="true"></ia-icon-edit-pencil>
            </button>
          </div>
          `,`
          `,`
        </div>
      </li>
    `])),t.id,i,()=>this.emitSelectedEvent(t),n,n,t.page,l=>this.editBookmark(l,t),e?"true":"false",!e&&t.note?(0,me.qy)(oc||(oc=Nr(["<p>","</p>"])),t.note):me.s6,e?this.editBookmarkComponent:me.s6)}get editBookmarkComponent(){return(0,me.qy)(sc||(sc=Nr([`
      <ia-bookmark-edit
        .bookmark=`,`
        .bookmarkColors=`,`
        .defaultBookmarkColor=`,`
        .showBookmark=`,`
        @saveBookmark=`,`
        @deleteBookmark=`,`
        @bookmarkColorChanged=`,`
      ></ia-bookmark-edit>
    `])),this.editedBookmark,this.bookmarkColors,this.defaultBookmarkColor,!1,this.saveBookmark,this.deleteBookmark,this.emitBookmarkColorChanged)}sortBookmarks(){return Object.keys(this.bookmarks).sort((t,e)=>+t>+e?1:+t<+e?-1:0).map(t=>this.bookmarks[t])}get bookmarksCount(){const t=this.bookmarks.length;return(0,me.qy)(ac||(ac=Nr(["<small>(",")</small>"])),t)}get headerSection(){return(0,me.qy)(lc||(lc=Nr([`<header>
      <h3>
        Bookmarks
        `,`
      </h3>
    </header>`])),this.bookmarks.length?this.bookmarksCount:me.s6)}get bookmarkslist(){const t=this.sortBookmarks(),e=Pa(t,n=>n?.id,this.bookmarkItem.bind(this));return(0,me.qy)(uc||(uc=Nr([`
      <ul>
        `,`
        <div class="separator"></div>
      </ul>
    `])),e)}render(){return(0,me.qy)(cc||(cc=Nr([`
      `,`
      `,`
    `])),this.renderHeader?this.headerSection:me.s6,Object.keys(this.bookmarks).length?this.bookmarkslist:me.s6)}static get styles(){return[(0,me.AH)(dc||(dc=Nr([`
      :host {
        display: block;
        overflow-y: auto;
        box-sizing: border-box;
        color: var(--primaryTextColor);
        margin-bottom: 2rem;
        --activeBorderWidth: 2px;
      }

      icon-bookmark {
        width: 16px;
        height: 24px;
      }

      .separator {
        background-color: var(--secondaryBGColor);
        width: 98%;
        margin: 1px auto;
        height: 1px;
      }

      small {
        font-style: italic;
      }

      .bookmark-header {
        display: flex;
        align-items: center;
        margin: 0;
        font-size: 1.4rem;
        font-weight: bold;
      }

      .bookmark-header > button:first-child {
        flex: 1;
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 4px;
      }

      ia-icon-edit-pencil {
        pointer-events: none;
      }

      p {
        padding: 0;
        margin: 5px 0 0 0;
        width: 98%;
        overflow-wrap: break-word;
      }

      ia-bookmark-edit {
        margin: 5px 5px 3px 6px;
      }

      ul {
        padding: 0;
        list-style: none;
        margin: var(--activeBorderWidth) 0.5rem 1rem 0;
      }
      ul > li:first-child .separator {
        display: none;
      }
      li {
        position: relative;
      }

      li .bookmark-card {
        border: var(--activeBorderWidth) solid transparent;
        border-radius: 4px;
      }

      li .bookmark-card.active {
        border: var(--activeBorderWidth) solid #538bc5;
      }

      .bookmark-header button {
        background: transparent;
        cursor: pointer;
        -webkit-appearance: none;
        appearance: none;
        box-sizing: border-box;
        border: none;
        padding: 0;
        text-align: left;
      }

      li button.edit {
        height: 34px;
        width: 34px;
        flex-shrink: 0;
        text-align: center;
      }
    `]))),Qc]}}customElements.define("ia-bookmarks-list",Zf);class Yf{constructor(t){const e=t.baseHost,n=t.signedIn,i=t.bookreader,l=t.modal,u=t.onProviderChange,h="referer=".concat(encodeURIComponent(location.href)),v="https://".concat(e,"/account/login?").concat(h);this.component=document.createElement("ia-bookmarks"),this.component.bookreader=i,this.component.displayMode=n?"bookmarks":"login",this.component.modal=l,this.component.loginOptions={loginClicked:this.bookmarksLoginClicked,loginUrl:v},this.bindEvents(),this.icon=(0,me.qy)(hc||(hc=(function(b,w){return w||(w=b.slice(0)),Object.freeze(Object.defineProperties(b,{raw:{value:Object.freeze(w)}}))})(['<icon-bookmark aria-hidden="true" role="presentation" state="hollow" style="--iconWidth: 16px; --iconHeight: 24px;"></icon-bookmark>']))),this.label="Bookmarks",this.id="bookmarks",this.onProviderChange=u,this.component.setup(),this.updateMenu(this.component.bookmarks.length)}updateMenu(t){this.menuDetails="(".concat(t,")")}bindEvents(){this.component.addEventListener("bookmarksChanged",this.bookmarksChanged.bind(this))}bookmarksChanged(t){let e=t.detail;const n=Object.keys(e.bookmarks).length;this.updateMenu(n),this.onProviderChange(e.bookmarks,e.showSidePanel)}bookmarksLoginClicked(){var t;(t=window.archive_analytics)===null||t===void 0||t.send_event_no_sampling("BookReader","BookmarksLogin",window.location.path)}}function mc(r,t){return t||(t=r.slice(0)),Object.freeze(Object.defineProperties(r,{raw:{value:Object.freeze(t)}}))}class Kf{constructor(t){let e=t.item,n=t.baseHost,i=t.bookreader;const l=e?.metadata,u=l.identifier,h=l.creator,v=l.title,b=Array.isArray(h)?h[0]:h,w=i.subPrefix||"";this.icon=(0,me.qy)(fc||(fc=mc(["",""])),Mh),this.label="Share this book",this.id="share",this.component=(0,me.qy)(pc||(pc=mc([`<iaux-in-share-panel
      .identifier=`,`
      .type=`,`
      .creator=`,`
      .description=`,`
      .baseHost=`,`
      .fileSubPrefix=`,`
    ></iaux-in-share-panel>`])),u,"book",b,v,n,w)}}const vc="default";class Jf{constructor(t){let e=t.baseHost,n=t.bookreader,i=t.onProviderChange;this.bookreader=n,this.onProviderChange=i,this.baseHost=e;const l=n.options.multipleBooksList.by_subprefix;if(this.viewableFiles=Object.keys(l).map(u=>l[u]),this.volumeCount=Object.keys(l).length,this.id="volumes",this.label="Viewable files (".concat(this.volumeCount,")"),this.icon=(0,me.qy)(gc||(gc=(function(u,h){return h||(h=u.slice(0)),Object.freeze(Object.defineProperties(u,{raw:{value:Object.freeze(h)}}))})(["",""])),zh),this.sortOrderBy=vc,this.component=document.createElement("iaux-in-viewable-files-panel"),this.component.addSortToUrl=!0,this.component.subPrefix=n.options.subPrefix||"",this.component.baseHost=e,this.component.fileList=[...this.viewableFiles],this.sortFilesComponent=document.createElement("iaux-in-sort-files-button"),this.sortFilesComponent.fileListRaw=this.viewableFiles,this.sortFilesComponent.addEventListener("fileListSorted",u=>this.handleFileListSorted(u)),this.actionButton=this.sortFilesComponent,this.bookreader.urlPlugin){this.bookreader.urlPlugin.pullFromAddressBar();const u=this.bookreader.urlPlugin.getUrlParam("sort");u!=="title_asc"&&u!=="title_desc"||(this.sortOrderBy=u)}this.sortFilesComponent.sortVolumes(this.sortOrderBy),this.onProviderChange(this.bookreader)}async handleFileListSorted(t){const e=t.detail,n=e.sortType,i=e.sortedFiles;this.viewableFiles=i,this.sortOrderBy=n,this.component.fileList=[...this.viewableFiles],await this.component.updateComplete,this.bookreader.urlPlugin&&(this.bookreader.urlPlugin.pullFromAddressBar(),this.sortOrderBy!==vc?this.bookreader.urlPlugin.setUrlParam("sort",this.sortOrderBy):this.bookreader.urlPlugin.removeUrlParam("sort")),this.onProviderChange(this.bookreader),this.multipleFilesClicked(this.sortOrderBy)}multipleFilesClicked(t){var e;(e=window.archive_analytics)===null||e===void 0||e.send_event("BookReader","VolumesSort|".concat(t),window.location.path)}}var bc,yc,wc,kc,xc,Sc,Cc;function is(r,t){return(function(e,n){var i=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(Array.isArray(e)&&(i==null||i===(typeof Symbol<"u"&&[][Symbol.iterator])||i===[]["@@iterator"]))return e;if(i!=null){var l,u,h,v,b=[],w=!0,x=!1;try{if(h=(i=i.call(e)).next,n!==0)for(;!(w=(l=h.call(i)).done)&&(b.push(l.value),b.length!==n);w=!0);}catch(P){x=!0,u=P}finally{try{if(!w&&i.return!=null&&(v=i.return(),Object(v)!==v))return}finally{if(x)throw u}}return b}})(r,t)||(function(e,n){if(e){if(typeof e=="string")return _c(e,n);var i={}.toString.call(e).slice(8,-1);return i==="Object"&&e.constructor&&(i=e.constructor.name),i==="Map"||i==="Set"?Array.from(e):i==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)?_c(e,n):void 0}})(r,t)||(function(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)})()}function _c(r,t){(t==null||t>r.length)&&(t=r.length);for(var e=0,n=Array(t);e<t;e++)n[e]=r[e];return n}function Pc(r,t){var e=Object.keys(r);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(r);t&&(n=n.filter(function(i){return Object.getOwnPropertyDescriptor(r,i).enumerable})),e.push.apply(e,n)}return e}function zr(r){for(var t=1;t<arguments.length;t++){var e=arguments[t]!=null?arguments[t]:{};t%2?Pc(Object(e),!0).forEach(function(n){Qf(r,n,e[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(r,Object.getOwnPropertyDescriptors(e)):Pc(Object(e)).forEach(function(n){Object.defineProperty(r,n,Object.getOwnPropertyDescriptor(e,n))})}return r}function Qf(r,t,e){return(t=(function(n){var i=(function(l){if(typeof l!="object"||!l)return l;var u;if(typeof Symbol<"u"&&(u=l[Symbol.toPrimitive])!==void 0){var h=u.call(l,"string");if(typeof h!="object")return h;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(l)})(n);return typeof i=="symbol"?i:i+""})(t))in r?Object.defineProperty(r,t,{value:e,enumerable:!0,configurable:!0,writable:!0}):r[t]=e,r}function hi(r,t){return t||(t=r.slice(0)),Object.freeze(Object.defineProperties(r,{raw:{value:Object.freeze(t)}}))}class ep extends me.WF{static get properties(){return{item:{type:Object},baseHost:{type:String},signedIn:{type:Boolean},fullscreen:{type:Boolean,reflect:!0,attribute:!0},sharedObserver:{type:Object,attribute:!1},modal:{type:Object,attribute:!1},loaded:{type:Boolean},menuShortcuts:{type:Array},menuContents:{type:Array},bookReaderLoaded:{type:Boolean},bookreader:{type:Object},bookIsRestricted:{type:Boolean},downloadableTypes:{type:Array},isAdmin:{type:Boolean},lendingInitialized:{type:Boolean},lendingStatus:{type:Object},menuProviders:{type:Object},fullscreenBranding:{type:Object}}}get itemNav(){return this.shadowRoot.querySelector("iaux-item-navigator")}constructor(){super(),this.item=void 0,this.bookreader=void 0,this.baseHost="archive.org",this.fullscreen=!1,this.signedIn=!1,this.modal=void 0,this.sharedObserver=void 0,this.loaded=!1,this.menuShortcuts=[],this.menuContents=[],this.openMenuName="",this.bookReaderCannotLoad=!1,this.bookReaderLoaded=!1,this.bookIsRestricted=!1,this.downloadableTypes=[],this.isAdmin=!1,this.lendingInitialized=!1,this.lendingStatus={},this.menuProviders={bookmarks:null,search:null,downloads:null,visualAdjustments:null,share:null,volumes:null},this.signedIn=!1,this.fullscreenBranding=(0,me.qy)(bc||(bc=hi(['<ia-icon-ia-logo aria-hidden="true"></ia-icon-ia-logo>']))),this._sharedObserverHandler={handleResize:this.handleResize.bind(this)},this._brWidth=0,this._brHeight=0,this.shortcutOrder=["fullscreen","volumes","chapters","search","translate","bookmarks","downloads","visualAdjustments","share","experiments"]}disconnectedCallback(){super.disconnectedCallback(),this.unloadSharedObserver()}firstUpdated(){this.modal||this.setModalManager(),this.sharedObserver||(this.sharedObserver=new Rd),this._bindEventListeners(),this.loaded=!0}updated(t){this.bookreader&&this.item&&this.bookReaderLoaded&&((t.has("loaded")&&this.loaded||t.has("item")||t.has("bookreader")||t.has("signedIn")||t.has("isAdmin")||t.has("modal"))&&this.initializeBookSubmenus(),t.has("sharedObserver")&&this.bookreader&&(this.loadSharedObserver(),this.initializeBookSubmenus()),t.has("downloadableTypes")&&this.initializeBookSubmenus())}loadSharedObserver(){var t;this.unloadSharedObserver(),(t=this.sharedObserver)===null||t===void 0||t.addObserver({target:this.mainBRContainer,handler:this._sharedObserverHandler})}unloadSharedObserver(){var t;(t=this.sharedObserver)===null||t===void 0||t.removeObserver({target:this.mainBRContainer,handler:this._sharedObserverHandler})}handleResize(t){let e=t.contentRect,n=t.target;const i=this._brWidth,l=this._brHeight,u=this.bookreader.animating;n===this.mainBRContainer&&(this._brWidth=e.width,this._brHeight=e.height),!i&&this._brWidth&&this.initializeBookSubmenus();const h=i!==this._brWidth,v=l!==this._brHeight;var b;u||!h&&!v||(b=this.bookreader)===null||b===void 0||b.resize()}manageFullScreenBehavior(){this.bookreader.options.enableFSLogoShortcut&&(this.fullscreen=this.bookreader.isFullscreen(),this.dispatchEvent(new CustomEvent("fullscreenStateUpdated",{detail:{fullscreen:this.fullscreen}})),this.fullscreen?this.addFullscreenShortcut():this.deleteFullscreenShortcut())}setModalManager(){let t=document.querySelector("modal-manager");t||(t=document.createElement("modal-manager"),document.body.appendChild(t)),this.modal=t}initializeBookSubmenus(){var t,e=this;const n={visualAdjustments:new Hf(zr(zr({},this.baseProviderConfig),{},{onProviderChange:()=>{this.updateMenuContents()}}))};this.baseProviderConfig.item&&(n.share=new Kf(this.baseProviderConfig)),this.shouldShowDownloadsMenu()&&(n.downloads=new Nf(this.baseProviderConfig)),(t=this.bookreader.options.plugins)!==null&&t!==void 0&&(t=t.search)!==null&&t!==void 0&&t.enabled&&(n.search=new jf(zr(zr({},this.baseProviderConfig),{},{onProviderChange:function(){let i=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null,l=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};i&&(e.bookreader=i),e.updateMenuContents(),l.openMenu!==!1&&(!e.isWideEnoughToOpenMenu||l!=null&&l.searchCanceled||setTimeout(()=>{e.updateSideMenu("search","open")},0))}}))),this.bookreader.options.enableBookmarks&&(n.bookmarks=new Yf(zr(zr({},this.baseProviderConfig),{},{onProviderChange:i=>{Object.keys(i).length?this.addMenuShortcut("bookmarks"):this.removeMenuShortcut("bookmarks"),this.updateMenuContents()}}))),this.bookreader.options.enableMultipleBooks&&(n.volumes=new Jf(zr(zr({},this.baseProviderConfig),{},{onProviderChange:function(){let i=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null;i&&(e.bookreader=i),e.updateMenuContents(),e.isWideEnoughToOpenMenu&&setTimeout(()=>{e.updateSideMenu("volumes","open")})}}))),Object.assign(this.menuProviders,n),this.addMenuShortcut("search"),this.addMenuShortcut("volumes"),this.updateMenuContents()}get mainBRContainer(){var t;return(t=this.bookreader)===null||t===void 0||(t=t.refs)===null||t===void 0||(t=t.$br)===null||t===void 0?void 0:t[0]}get baseProviderConfig(){return{baseHost:this.baseHost,modal:this.modal,sharedObserver:this.sharedObserver,bookreader:this.bookreader,item:this.item,signedIn:this.signedIn,isAdmin:this.isAdmin,onProviderChange:()=>{}}}get isWideEnoughToOpenMenu(){return this._brWidth>=640}updateSideMenu(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:"",e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"open";var n;if(t){if(this.openMenuName=t,e==="open")(n=this.itemNav)===null||n===void 0||n.openShortcut(t);else if(e==="toggle"){var i;(i=this.itemNav)===null||i===void 0||i.toggleMenu()}}}addFullscreenShortcut(){this.menuShortcuts.push({icon:this.fullscreenShortcut,id:"fullscreen"}),this._sortMenuShortcuts()}deleteFullscreenShortcut(){this.menuShortcuts=this.menuShortcuts.filter(t=>t.id!=="fullscreen"),this._sortMenuShortcuts()}get fullscreenShortcut(){return(0,me.qy)(yc||(yc=hi([`
      <button
        @click=`,`
        title="Exit fullscreen view"
      >`,`</button>
    `])),()=>this.bookreader.exitFullScreen(),this.fullscreenBranding)}updateMenuContents(){const t=(0,it.Ul)(Object.entries(this.menuProviders).filter(n=>{let i=is(n,2);return i[0],!!i[1]}).filter(n=>{let i=is(n,2),l=i[0];return i[1],l!=="downloads"||this.shouldShowDownloadsMenu()}),n=>{let i=is(n,2),l=i[0];i[1];const u=this.shortcutOrder.indexOf(l);return u===-1?this.shortcutOrder.length:u}).map(n=>{let i=is(n,2);return i[0],i[1]});var e;this.shouldShowDownloadsMenu()&&((e=this.menuProviders.downloads)===null||e===void 0||e.update(this.downloadableTypes)),this.menuContents=t}shouldShowDownloadsMenu(){if(!this.downloadableTypes.length)return!1;if(this.bookIsRestricted===!1||this.isAdmin)return!0;const t=this.lendingStatus.user_loan_record,e=t===void 0?{}:t;return!Array.isArray(e)&&e.type&&e.type!=="SESSION_LOAN"}addMenuShortcut(t){this.menuShortcuts.find(e=>e.id===t)||this.menuProviders[t]&&(this.menuShortcuts.push(this.menuProviders[t]),this._sortMenuShortcuts())}removeMenuShortcut(t){this.menuShortcuts=this.menuShortcuts.filter(e=>e.id!==t),this._sortMenuShortcuts()}_sortMenuShortcuts(){this.menuShortcuts=(0,it.Ul)(this.menuShortcuts,t=>{const e=this.shortcutOrder.indexOf(t.id);return e===-1?this.shortcutOrder.length:e})}_bindEventListeners(){window.addEventListener("BookReader:PostInit",t=>{this.bookreader=t.detail.props,this.bookreader.shell=this,this.bookReaderLoaded=!0,this.bookReaderCannotLoad=!1,this.loaded=!0,this.loadSharedObserver(),setTimeout(()=>this.bookreader.resize(),0)}),window.addEventListener("BookReader:fullscreenToggled",t=>{const e=t.detail.props;e&&(this.bookreader=e),this.manageFullScreenBehavior()},{passive:!0}),window.addEventListener("BookReader:ToggleSearchMenu",t=>{this.updateSideMenu("search","toggle")}),window.addEventListener("LendingFlow:PostInit",t=>{let e=t.detail;const n=e.downloadTypesAvailable,i=e.lendingStatus,l=e.isAdmin,u=e.previewType;this.lendingInitialized=!0,this.downloadableTypes=n,this.lendingStatus=i,this.isAdmin=l,this.bookReaderCannotLoad=u==="singlePagePreview",this.loaded=!0}),window.addEventListener("BRJSIA:PostInit",t=>{let e=t.detail;const n=e.isRestricted,i=e.downloadURLs;this.bookReaderLoaded=!0,this.downloadableTypes=i,this.bookIsRestricted=n}),window.addEventListener("contextmenu",t=>this._manageContextMenuVisibility(t),{capture:!0})}_manageContextMenuVisibility(t){var e,n;const i=t.target;if((e=window.archive_analytics)===null||e===void 0||e.send_event("BookReader","contextmenu-".concat(this.bookIsRestricted?"restricted":"unrestricted"),i==null||(n=i.classList)===null||n===void 0?void 0:n.value),this.bookIsRestricted)return i.classList.value.match(/BRscreen|BRpageimage/g)?(t.preventDefault(),!1):void 0}get itemImage(){var t;const e=(t=this.item)===null||t===void 0?void 0:t.metadata.identifier,n="https://".concat(this.baseHost,"/services/img/").concat(e);return(0,me.qy)(wc||(wc=hi(['<img class="cover-img" src=',' alt="cover image for ','">'])),n,e)}get placeholder(){return(0,me.qy)(kc||(kc=hi(['<div class="placeholder">',"</div>"])),this.itemImage)}render(){return(0,me.qy)(xc||(xc=hi([`
      <iaux-item-navigator
        ?viewportInFullscreen=`,`
        .basehost=`,`
        .item=`,`
        .modal=`,`
        .loaded=`,`
        .sharedObserver=`,`
        ?signedIn=`,`
        .menuShortcuts=`,`
        .menuContents=`,`
        .openMenu=`,`
      >
        <div slot="header">
          <slot name="header"></slot>
        </div>
        <div slot="main">
          `,`
        </div>
      </iaux-item-navigator>
    `])),this.fullscreen,this.baseHost,this.item,this.modal,this.loaded,this.sharedObserver,this.signedIn,this.menuShortcuts,this.menuContents,this.openMenuName,this.bookReaderCannotLoad?this.placeholder:(0,me.qy)(Sc||(Sc=hi(['<slot name="main"></slot>']))))}static get styles(){return(0,me.AH)(Cc||(Cc=hi([`
      :host {
        display: block;
        --primaryBGColor: var(--black, #000);
        --secondaryBGColor: #222;
        --tertiaryBGColor: #333;
        --primaryTextColor: var(--white, #fff);
        --primaryCTAFill: #194880;
        --primaryCTABorder: #c5d1df;
        --secondaryCTAFill: #333;
        --secondaryCTABorder: #999;
        --primaryErrorCTAFill: #e51c26;
        --primaryErrorCTABorder: #f8c6c8;
        background-color: var(--primaryBGColor);
        position: relative;
      }

      :host([fullscreen]),
      iaux-item-navigator[viewportinfullscreen] {
        position: fixed;
        inset: 0;
        height: 100%;
        min-height: unset;
      }

      div[slot="header"] {
        display: flex;
        width: 100%;
      }

      div[slot="main"] {
        display: flex;
        width: 100%;
        height: 100%;
      }

      slot {
        display: block;
        flex: 1;
      }

      slot,
      slot > * {
        display: block;
        height: 100%;
        width: inherit;
      }
      .placeholder {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        margin: 5%;
      }
      .cover-img {
        max-height: 300px;
      }

      iaux-item-navigator {
        display: block;
        width: 100%;
        min-height: var(--br-height, inherit);
        height: var(--br-height, 100%);
        color: var(--primaryTextColor);
        --menuButtonLabelDisplay: block;
        --menuWidth: 320px;
        --menuSliderBg: var(--secondaryBGColor);
        --activeButtonBg: var(--tertiaryBGColor);
        --subpanelRightBorderColor: var(--secondaryCTABorder);
        --animationTiming: 100ms;
        --iconFillColor: var(--primaryTextColor);
        --iconStrokeColor: var(--primaryTextColor);
        --menuSliderHeaderIconHeight: 2rem;
        --menuSliderHeaderIconWidth: 2rem;
        --iconWidth: 2.4rem;
        --iconHeight: 2.4rem;
        --shareLinkColor: var(--primaryTextColor);
        --shareIconBorder: var(--primaryTextColor);
        --shareIconBg: var(--secondaryBGColor);
        --activityIndicatorLoadingDotColor: var(--primaryTextColor);
        --activityIndicatorLoadingRingColor: var(--primaryTextColor);
      }
    `])))}}window.customElements.define("ia-bookreader",ep);function ed(){return{el:"#BookReader",showToolbar:!1,onePage:{autofit:"height"},enableFSLogoShortcut:!0,enableBookmarks:!1,enablePageResume:!1,enableTtsPlugin:!1,enableUrlPlugin:!1,defaults:"mode/1up",enableSearch:!0,searchInsideUrl:"/fulltext/inside.php",initialSearchTerm:null,imagesBaseURL:"/bookreader/BookReader/images/",defaultStartLeaf:0,titleLeaf:0,controls:{twoPage:{visible:!1},viewmode:{visible:!1},bookLeft:{visible:!1},bookRight:{visible:!1}},bookType:"linerNotes"}}function tp(r,t){if(!t)throw new Error("loadBookReader needs the BookReader class. Pass its constructor in.");const e=r.brOptions,n={...ed(),...e},i=new t(n),l=t.prototype.getPageURI;i.getPageURI=(h,v=1,b=0)=>{const w=Math.pow(2,Math.floor(Math.log2(Math.max(1,v)))),x=l.call(i,h,w,b);if(!x)return x;const P=x.indexOf("?")>-1?"&":"?";return`${x}${P}scale=${w}&rotate=${b}`};const u=r?.data?.isRestricted;return window.dispatchEvent(new CustomEvent("contextmenu",{detail:{isRestricted:u}})),i}async function np(r){return await new Promise((e,n)=>{const i=new Image;i.onload=()=>e(i),i.onerror=n,i.src=r})}async function rp(r){const t=[];return await Promise.all(r.map(async e=>{let n;try{n=await np(e.uri)}catch{n=new Image(300,300)}const i=r.indexOf(e);t[i]={...e,width:n.width,height:n.height}})),t}async function ip({images:r=[],itemIdentifier:t="",itemTitle:e="",baseHost:n="archive.org"}){const i=(await fetch(`https://${n}/metadata/${t}/metadata`).then(P=>P.json())).result||{},l=r.map((P,O)=>{const I=O%2===1?"L":"R";return{uri:na(t,P,`https://${n}`),leafNum:O,pageType:"Normal",pageSide:I}}),u=await rp(l),h=[];u.forEach((P,O)=>{if(O===0){h.push([P]);return}if(O%2===1){h.push([P]);return}O%2===0&&h[h.length-1].push(P)});const b={...{bookId:t,bookPath:na(t,"",""),bookTitle:e,defaults:"mode/1up",dfaultStartLeaf:0,ppi:200,data:h},...ed(),enableSearch:!1,plugins:{textSelection:{enabled:!1}}};return{data:{streamOnly:!1,isRestricted:!1,id:t,subPrefix:t,bookUrl:`/details/${t}`},brOptions:b,metadata:i}}var op=Object.defineProperty,sp=Object.getOwnPropertyDescriptor,Oa=(r,t,e,n)=>{for(var i=n>1?void 0:n?sp(t,e):t,l=r.length-1,u;l>=0;l--)(u=r[l])&&(i=(n?u(t,e,i):u(i))||i);return n&&i&&op(t,e,i),i};let Mo=class extends on{constructor(){super(...arguments),this.iaIdentifier="",this.gradType=""}updated(r){r.has("iaIdentifier")&&this.setGradType()}hashStrToInt(r){return r.split("").reduce((t,e)=>t+e.charCodeAt(0),0)}setGradType(){let r=0;this.iaIdentifier?(r=this.hashStrToInt(this.iaIdentifier)%6,this.gradType=`grad${r}`):this.gradType="grad0",this.dispatchEvent(new CustomEvent("iaMusicNoImageAvailable",{detail:{gradient:r,gradType:this.gradType,identifier:this.iaIdentifier},bubbles:!0,composed:!0}))}render(){return Tt`
      <div class="no-image">
        <div class="audio-icon ${this.gradType}">${$d}</div>
      </div>
    `}};Mo.styles=bt`
    .audio-icon {
      margin: auto;
      display: block;
      height: var(--imageHeight, 100%);
      width: var(--imageWidth, 100%);
      opacity: 0.8;
      color: var(--iconFillColor, #000);
      font-size: 0;
    }

    .audio-icon svg {
      display: block;
      width: 100%;
      height: 100%;
    }
    :host {
      height: 100%;
      width: 100%;
    }

    .audio-icon {
      border: 1px solid #fff8;
    }

    .audio-icon.grad0 {
      background: linear-gradient(
        hsl(300, 80%, 55%),
        hsl(330, 80%, 33%) 35%,
        hsl(330, 80%, 22%) 70%,
        hsl(0, 0%, 0%)
      );
    }

    .audio-icon.grad1 {
      background: linear-gradient(
        hsl(200, 80%, 55%),
        hsl(230, 80%, 33%) 35%,
        hsl(230, 80%, 22%) 70%,
        hsl(0, 0%, 0%)
      );
    }

    .audio-icon.grad2 {
      background: linear-gradient(
        hsl(160, 80%, 55%),
        hsl(190, 80%, 33%) 35%,
        hsl(190, 80%, 22%) 70%,
        hsl(0, 0%, 0%)
      );
    }

    .audio-icon.grad3 {
      background: linear-gradient(
        hsl(250, 80%, 55%),
        hsl(280, 80%, 33%) 35%,
        hsl(280, 80%, 22%) 70%,
        hsl(0, 0%, 0%)
      );
    }

    .audio-icon.grad4 {
      background: linear-gradient(
        hsl(280, 80%, 55%),
        hsl(310, 80%, 33%) 35%,
        hsl(310, 80%, 22%) 70%,
        hsl(0, 0%, 0%)
      );
    }

    .audio-icon.grad5 {
      background: linear-gradient(
        hsl(340, 80%, 55%),
        hsl(0, 80%, 33%) 35%,
        hsl(0, 80%, 22%) 70%,
        hsl(0, 0%, 0%)
      );
    }
  `;Oa([hn({type:String,reflect:!0,attribute:!0})],Mo.prototype,"iaIdentifier",2);Oa([hn({type:String,reflect:!0})],Mo.prototype,"gradType",2);Mo=Oa([ma("ia-music-image-placeholder"),ba()],Mo);const ap=Tt`
  <svg
    id="more-inside-icon"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
  >
    <path
      d="m96.8125698 30.0518396-12.4391845 11.1531924c-6.4532715-6.3905169-12.9677985-11.5730208-19.5435809-15.5475116s-12.5677954-6.5813314-17.976039-7.8205218c-5.4082436-1.2391903-10.6069142-1.851437-15.5960116-1.8369986-4.9890974.0149552-9.3415934.6580779-13.0574879 1.9296264-3.7158945 1.2715486-6.9635733 2.5779337-9.74303641 3.9191553-2.77946307 1.3412217-4.90933068 2.5788117-6.38960283 3.7127699l-2.06762666 1.7089107c7.29513996.9354669 14.2472986 2.8747038 20.856476 5.8177108 6.6091773 2.9430069 12.0620941 6.1781707 16.3587501 9.7054913 4.2966561 3.5273205 8.0790367 6.9908189 11.3471418 10.3904951 3.2681052 3.3996761 5.6276868 6.2214567 7.0787448 8.4653416l2.1765871 3.3658274-13.0786842 11.7265792 55.2609844 8.2580923z"
      fill-rule="evenodd"
      class="fill-color"
    />
  </svg>
`;var lp=Object.defineProperty,up=Object.getOwnPropertyDescriptor,jn=(r,t,e,n)=>{for(var i=n>1?void 0:n?up(t,e):t,l=r.length-1,u;l>=0;l--)(u=r[l])&&(i=(n?u(t,e,i):u(i))||i);return n&&i&&lp(t,e,i),i};let Cn=class extends on{constructor(){super(...arguments),this.showAllPhotos=!1,this.baseHost="archive.org",this.signedIn=!1,this.itemIdentifier="",this.fullscreenActive=!1,this.reInitBrAtFullscreen=!1,this.noImageAvailable=!1,this.backgroundTheme="dark",this.bindBrEvents=()=>{window.addEventListener("BookReader:PostInit",this.handleBrPostInit),window.addEventListener("BookReader:fullscreenToggled",()=>{this.fullscreenActive=this.bookreader?.isFullscreen()||!1;const r=this.fullscreenActive?"fullscreenOpened":"fullscreenClosed";this.dispatchEvent(new Event(r))})}}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("BookReader:PostInit",this.handleBrPostInit)}firstUpdated(){this.bindBrEvents()}updated(r){r.has("linerNotesManifest")&&this.linerNotesManifest&&this.loadFreshBookReaderFromManifest(),r.has("showAllPhotos")&&this.showAllPhotos&&(this.bookreader?setTimeout(()=>this.bookreader?.resize(),500):this.initBr(500))}render(){if(this.noImageAvailable)return Tt`
        <div class="no-images">
          <ia-music-image-placeholder .iaIdentifier=${this.itemIdentifier}
            >${ns("no image available")}</ia-music-image-placeholder
          >
        </div>
      `;const r=this.backgroundTheme==="light"?"light":"",t=this.showAllPhotos?"show-back":"",e=this.fullscreenActive?"fullscreenActive":"";return Tt`
      <div
        class=${`flip-card ${t} ${e} ${r}`}
      >
        <div class="flip-card-inner">
          <div class="flip-card-front">${this.photoAlbumCover}</div>
          <div class="flip-card-back">${this.linerNotesView}</div>
        </div>
      </div>
    `}togglePhotoViewer(){this.showAllPhotos=!this.showAllPhotos,this.showAllPhotos||(this.fullscreenActive=!1,this.dispatchEvent(new Event("fullscreenClosed")))}get imageBaseUrl(){return na(this.itemIdentifier,"",`https://${this.baseHost}`)}get primaryImage(){if(this.linerNotesManifest)return this.linerNotesManifest.brOptions.data?.flat()[0]?.uri||void 0}get linerNotesView(){return Tt`
      <div class=${"photo-viewer-container"}>
        <button
          id="close-photo-viewer"
          @click=${()=>{this.bookreader?.exitFullScreen(),this.togglePhotoViewer()}}
        >
          <span class="sr-only">${ns("Click to close Photo Viewer.")}</span>
          ${jd}
        </button>
        <ia-bookreader
          .item=${this.linerNotesManifest}
          .baseHost=${this.baseHost}
          .signedIn=${this.signedIn}
          ><div slot="main"><slot name="main"></slot></div
        ></ia-bookreader>
      </div>
    `}get photoAlbumCover(){const r=this.itemMD?.title??this.itemIdentifier,t=this.primaryImage?this.primaryImage:`//${this.baseHost}/services/img/${this.itemIdentifier}`;return Tt`
      <div class="cover-art">
        <button
          class="click-for-photos"
          @click=${async()=>{this.togglePhotoViewer()}}
        >
          <img
            src=${t}
            alt=${ns(Od`primary image for ${r}`)}
            @load=${e=>{const n=e.target,{width:i,height:l}=n.getBoundingClientRect();this.dispatchEvent(new CustomEvent("coverImageLoaded",{detail:{width:i,height:l,target:n}}))}}
          />
          <span class="sr-only">See all photos for ${r}</span>
          <div id="see-more-cta">
            <p><span>${ns("See more")}</span> <span>${ap}</span></p>
          </div>
        </button>
      </div>
    `}handleBrPostInit(r){this.bookreader=r?.detail.props,setTimeout(()=>{this.bookreader?.jumpToIndex(0),this.bookreader?.resize()},1e3)}prepareLightDomHook(){const r=this.lightDomHook?.querySelector("div.bookreader-slot");r&&this.lightDomHook?.removeChild(r)}async loadFreshBookReaderFromManifest(){await this.mountBookReaderLightDomHook(),await this.initBr()}async initBr(r=0){await new Promise(t=>{setTimeout(t,r)}),this.bookreader=this.linerNotesManifest&&tp(this.linerNotesManifest,this.bookReaderConstructor),this.bookreader?.init()}async mountBookReaderLightDomHook(){await new Promise(r=>{const t=this.lightDomHook?.querySelector("div.bookreader-slot");t&&this.lightDomHook?.removeChild(t);const e=document.createElement("div");e.setAttribute("slot","main"),e.classList.add("bookreader-slot");const n=document.createElement("div");n.classList.add("liner-notes"),e.append(n),this.lightDomHook?.append(e),n.setAttribute("id","BookReader"),n.classList.add("BookReader"),r(!0)})}};Cn.styles=bt`
    :host {
      display: block;
    }

    :host[fullscreenactive],
    .flip-card.fullscreenActive {
      position: absolute;
      inset: 0;
      height: var(--linerNotesFullscreenHeight, 100vh);
    }

    div.no-images {
      display: flex;
      height: inherit;
    }
    div.no-images * {
      --iconFillColor: white;
      --iconHeight: 250px;
      --iconWidth: 250px;
      margin: auto;
    }

    ia-icon-texts {
      height: 50px;
      width: 50px;
      --iconFillColor: white;
      display: block;
    }

    button {
      cursor: pointer;
      border: 1px solid transparent;
      background-color: transparent;
    }

    .cover-art,
    button.click-for-photos {
      height: inherit;
      position: relative;
      padding: 0;
    }

    button.click-for-photos {
      display: flex;
      margin: auto;
      min-height: 30%;
      min-width: 25%;
    }

    button.click-for-photos img {
      display: block;
      overflow: hidden;
      object-fit: contain;
      object-position: top;
      max-width: 100%;
      margin-top: 18px;
      max-height: calc(var(--linerNotesInTheaterHeight, 100%) - 30px);
    }

    button.click-for-photos ia-icon-texts,
    button#close-photo-viewer {
      position: absolute;
      top: 0;
      right: 0;
    }

    button span.sr-only {
      position: absolute;
      height: 1px;
      width: 1px;
      top: 0;
      left: 0;
      visibility: hidden;
    }

    button#close-photo-viewer {
      border: none;
      z-index: 2;
      padding: 0;
    }

    button#close-photo-viewer svg {
      display: block;
      padding: 10px;
      height: 20px;
      width: 20px;
      color: var(--iconFillColor, #fff);
    }

    .flip-card {
      width: 100%;
      height: 100%;
      perspective: 1000px;
    }

    .flip-card-inner {
      position: relative;
      width: 100%;
      height: 100%;
      text-align: center;
      transition: transform 0.6s;
      transform-style: preserve-3d;
    }

    .flip-card.show-back .flip-card-inner {
      transform: rotateY(180deg);
    }

    .flip-card.show-back .flip-card-front .cover-art {
      transition: height 0.5s;
      height: 100%;
      visibility: hidden;
    }

    .flip-card-front,
    .flip-card-back {
      position: absolute;
      width: 100%;
      height: 100%;
      background-color: transparent;
      -webkit-backface-visibility: hidden;
      backface-visibility: hidden;
    }

    .flip-card-back {
      transform: rotateY(180deg);
    }

    .photo-viewer-container {
      height: inherit;
    }

    ia-bookreader {
      display: block;
      background-color: transparent;
    }

    /* see more cta */
    .flip-card #see-more-cta {
      font-family: 'Helvetica Neue Bold', Helvetica, Arial, sans-serif;
      font-weight: bold;
      font-size: 14px;
      align-self: end;
      margin: 0;
      position: absolute;
      top: 0;
      right: 0;
    }
    .flip-card #see-more-cta p {
      display: inline-block;
      margin: 0;
      width: 90px;
    }
    .flip-card #see-more-cta svg {
      position: absolute;
      width: 16px;
      margin-left: 0px;
      top: 0;
      right: 0;
      margin-top: -2px;
    }

    .flip-card #see-more-cta {
      color: white;
    }
    .flip-card #see-more-cta .fill-color {
      fill: white;
    }

    .flip-card.light #see-more-cta {
      color: #222;
    }
    .flip-card.light #see-more-cta .fill-color {
      fill: #222;
    }
  `;jn([hn({type:Boolean,reflect:!0})],Cn.prototype,"showAllPhotos",2);jn([hn({type:String,attribute:!0,reflect:!0})],Cn.prototype,"baseHost",2);jn([hn({type:Boolean,reflect:!0})],Cn.prototype,"signedIn",2);jn([hn({type:String,reflect:!0,attribute:!0})],Cn.prototype,"itemIdentifier",2);jn([hn({type:Object})],Cn.prototype,"itemMD",2);jn([hn({type:Object})],Cn.prototype,"linerNotesManifest",2);jn([hn({type:Object})],Cn.prototype,"bookreader",2);jn([hn({attribute:!1})],Cn.prototype,"bookReaderConstructor",2);jn([hn({type:Boolean,reflect:!0})],Cn.prototype,"fullscreenActive",2);jn([hn({type:Boolean})],Cn.prototype,"reInitBrAtFullscreen",2);jn([hn({type:Boolean,reflect:!0})],Cn.prototype,"noImageAvailable",2);jn([hn({attribute:!0,type:String,reflect:!0})],Cn.prototype,"backgroundTheme",2);jn([hn({type:Object})],Cn.prototype,"lightDomHook",2);jn([ga("button.click-for-photos img")],Cn.prototype,"coverImage",2);Cn=jn([ma("ia-music-photo-viewer"),ba()],Cn);var cp=Object.defineProperty,dp=Object.getOwnPropertyDescriptor,Lo=(r,t,e,n)=>{for(var i=n>1?void 0:n?dp(t,e):t,l=r.length-1,u;l>=0;l--)(u=r[l])&&(i=(n?u(t,e,i):u(i))||i);return n&&i&&cp(t,e,i),i};const ko="gd73-06-10.sbd.hollister.174.sbeok.shnf",hp=["RFKJune73extras/Covers/GD6-10-73FrontCowboys.jpg","RFKJune73extras/Covers/GD6-10-73BackCowboys.jpg","RFKJune73extras/Covers/GD6-10-73fronttyedie.jpg","RFKJune73extras/Covers/GD6-10-73backtyedie.jpg"],td=document.createElement("style");td.textContent="modal-manager[mode='closed'] { display: none; }";document.head.append(td);let Fi=class extends on{constructor(){super(...arguments),this.identifier="my-album-identifier",this.loadError=""}createRenderRoot(){return this}firstUpdated(){this.viewer.lightDomHook=this.viewer,this.viewer.addEventListener("click",()=>{this.manifest||this.loadManifest()})}async loadManifest(){try{this.manifest=await ip({images:hp,itemIdentifier:ko,itemTitle:ko})}catch{this.loadError=`Couldn't load the photos for ${ko}`}}render(){return Tt`
      <style>
        ia-music-photo-viewer-story .demo-box {
          width: 480px;
          height: 480px;
        }
        ia-music-photo-viewer-story ia-music-photo-viewer .BookReader {
          height: 480px;
        }
      </style>
      <story-template
        elementTag="ia-music-photo-viewer"
        elementClassName="IAMusicPhotoViewer"
        importPath="ia-music-player/ia-music-photo-viewer"
        .customExampleUsage=${this.exampleUsage}
      >
        <div slot="demo">
          <p>
            Photos from <code>${ko}</code>. Click the cover to open the
            photos in BookReader.
          </p>
          ${this.loadError?Tt`<p>${this.loadError}</p>`:ta}
          <div class="demo-box">
            <ia-music-photo-viewer
              id="liner-notes-viewer"
              .itemIdentifier=${ko}
              .linerNotesManifest=${this.manifest}
              .bookReaderConstructor=${le}
            ></ia-music-photo-viewer>
          </div>

          <p>
            No cover image. The placeholder's gradient is picked from the item
            identifier.
          </p>
          <div class="demo-box">
            <ia-music-photo-viewer
              noimageavailable
              .itemIdentifier=${this.identifier}
            ></ia-music-photo-viewer>
          </div>
        </div>

        <form slot="settings">
          <table>
            <tr>
              <td><label for="settings__identifier">Item identifier</label></td>
              <td>
                <input
                  type="text"
                  id="settings__identifier"
                  .value=${this.identifier}
                  @input=${r=>{this.identifier=r.target.value}}
                />
              </td>
            </tr>
          </table>
        </form>

        <div slot="usage-notes">
          <p>
            Shows an album's cover image, and opens the liner notes in
            BookReader when it has them. Pass the BookReader manifest in
            <code>linerNotesManifest</code> (see
            <code>generateBookReaderManifest</code> in
            <code>ia-music-player/bookreader-utils</code>). Also pass the
            BookReader class in <code>bookReaderConstructor</code>. The element
            doesn't look it up on <code>window</code>, and it throws if it's
            missing.
          </p>
        </div>
      </story-template>
    `}get exampleUsage(){return`<ia-music-photo-viewer
  .itemIdentifier=\${this.identifier}
  .linerNotesManifest=\${this.manifest}
  .bookReaderConstructor=\${BookReader}
></ia-music-photo-viewer>`}};Lo([va()],Fi.prototype,"identifier",2);Lo([va()],Fi.prototype,"manifest",2);Lo([va()],Fi.prototype,"loadError",2);Lo([ga("#liner-notes-viewer")],Fi.prototype,"viewer",2);Fi=Lo([ma("ia-music-photo-viewer-story"),ba()],Fi);export{Fi as IAMusicPhotoViewerStory};
