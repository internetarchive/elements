import{b as n,m as r,h as b}from"./index-DgCIre1J.js";import"./ia-icon-label-CCg7Yoqc.js";import{o as u}from"./style-map-DSCRtTuz.js";const o={ia:"ia",beta:"beta",youtube:"youtube",spotify:"spotify",webamp:"webamp"},i={get iaSamples(){return r("Samples")},get iaPlayer(){return r("Player")},get beta(){return r("Beta")},get spotify(){return r("Spotify")},get webamp(){return r("Webamp")},get youtube(){return r("YouTube")}},c={get ia(){return n`<img
      class="ia"
      src="https://archive.org/images/music-theater/internet-archive.svg"
      alt=${r("Internet Archive logo")}
      style="height: 20px; width: 20px;"
    />`},get beta(){return n`<img
      class="ia-beta"
      src="https://archive.org/images/music-theater/streaming.svg"
      alt=${r("Internet Archive beta player logo")}
      style="height: 20px; width: 20px;"
    />`},get spotify(){return n`<img
      class="spotify"
      src="https://archive.org/images/music-theater/spotify.svg"
      alt=${r("Spotify logo")}
      style="display: block;"
    />`},get webamp(){return n`<img
      class="webamp"
      src="https://archive.org/images/music-theater/webamp.svg"
      alt=${r("Webamp logo")}
      style="height: 20px;"
    />`},get youtube(){return n`<img
      class="youtube"
      src="https://archive.org/images/music-theater/youtube.svg"
      alt=${r("YouTube logo")}
      style="height: 20px; width: 20px; display: block;"
    />`}},p=({label:e=i.iaPlayer,selected:t})=>{const s=u({filter:t?"invert(1)":"invert(0)",height:"20px",width:"20px"}),l=b({selected:t,"invert-icon-at-hover-selected":t});return n`
    <ia-icon-label class=${l}>
      <span slot="icon" style=${s}>${c.ia}</span>
      <span>${e}</span>
    </ia-icon-label>
  `},m=e=>{const a=u({filter:e?"invert(1)":"invert(0)",height:"20px",width:"20px"}),s=b({selected:e,"invert-icon-at-hover-selected":e});return n`
    <ia-icon-label class=${s}>
      <span slot="icon" style=${a}>${c.beta}</span>
      <span>${i.beta}</span>
    </ia-icon-label>
  `},h=e=>n`
  <ia-icon-label class="${e?"selected":""}">
    <span slot="icon">${c.spotify}</span>
    <span>${i.spotify}</span>
  </ia-icon-label>
`,g=e=>{const a=u({filter:e?"invert(1)":"invert(0)",height:"20px",width:"20px"}),s=b({selected:e,"invert-icon-at-hover-selected":e});return n`
    <ia-icon-label class=${s}>
      <span slot="icon" style=${a}>${c.webamp}</span>
      <span>${i.webamp}</span>
    </ia-icon-label>
  `},$=e=>n`
  <ia-icon-label class="${e?"selected":""}">
    <span slot="icon">${c.youtube}</span>
    <span>${i.youtube}</span>
  </ia-icon-label>
`,B=({samples:e,onClick:t,href:a,selected:s})=>{const l=e?i.iaSamples:i.iaPlayer;return n`
    <a href=${a} @click=${()=>t()}>${p({label:l,selected:s})}</button>
  `},D=({samples:e,onClick:t,selected:a})=>{const s=e?i.iaSamples:i.iaPlayer;return n`
    <button @click=${l=>t(l)} class="ia">
      ${p({label:s,selected:a})}
    </button>
  `},P=({onClick:e,selected:t})=>n`<button
    @click=${a=>e(a)}
    class="ia-beta"
  >
    ${m(t)}
  </button>`,I=({onClick:e,selected:t})=>n`<button @click=${a=>e(a)} class="sp">
    ${h(t)}
  </button>`,T=({onClick:e,href:t,selected:a})=>{const s=`${t}?webamp=default`;return n`
    <a href=${s} @click=${l=>e(l)} class="wa">${g(a)}</button>
  `},A=({onClick:e,selected:t})=>n`<button @click=${a=>e(a)} class="yt">
    ${$(t)}
  </button>`,d=({samples:e,onClick:t,href:a,selectedOption:s})=>({url:a,selectedHandler:y=>{t(y)},label:p({label:e?i.iaSamples:i.iaPlayer,selected:s===o.ia}),id:o.ia}),w=({samples:e,onClick:t,selectedOption:a})=>({selectedHandler:l=>{t(l)},label:p({label:e?i.iaSamples:i.iaPlayer,selected:a===o.ia}),id:o.ia}),f=({onClick:e,selectedOption:t})=>({selectedHandler:s=>{e(s)},label:m(t===o.beta),id:o.beta}),v=({onClick:e,selectedOption:t})=>({selectedHandler:s=>{e(s)},label:h(t===o.spotify),id:o.spotify}),x=({href:e,onClick:t,selectedOption:a})=>{const s=l=>{t(l)};return{url:`${e}?webamp=default`,selectedHandler:s,label:g(a===o.webamp),id:o.webamp}},k=({onClick:e,selectedOption:t})=>({selectedHandler:s=>{e(s)},label:$(t===o.youtube),id:o.youtube}),O=e=>{const{spotify:t,beta:a,youtube:s,selectedOption:l}=e;return[l===o.webamp?d(e):w(e),a?f(e):null,t?v(e):null,s?k(e):null,x(e)].filter(Boolean)};export{D as a,P as b,o as c,O as d,c as e,B as i,I as s,T as w,A as y};
