import{n,e as p,c,i as y,A as m,m as b,b as h,a as f}from"./index-DgCIre1J.js";import{l as d}from"./localized-decorator-jcVA-6g2.js";var g=Object.defineProperty,w=Object.getOwnPropertyDescriptor,i=(t,r,o,a)=>{for(var e=a>1?void 0:a?w(r,o):r,u=t.length-1,l;u>=0;u--)(l=t[u])&&(e=(a?l(r,o,e):l(e))||e);return a&&e&&g(r,o,e),e};let s=class extends y{constructor(){super(...arguments),this.iaUrn="",this.display=!1,this.baseHost="https://archive.org"}get youTubeUrl(){if(!this.iaUrn||!this.iaUrn.match(/urn:youtube:/g))return"";const r=this.iaUrn.replace(/urn:youtube:/g,"").replace(/:/g,"/"),o=`origin=${this.baseHost}&widgetid=1&autoplay=1&rel=0`;return`https://www.youtube.com/embed/${r}?${o}`}render(){const t=this.youTubeUrl;return t?h`
      <iframe
        id="embed-iframe"
        src="${t}"
        width="100%"
        height="200"
        frameborder="0"
        allowtransparency="true"
        allow="encrypted-media"
        title=${b("YouTube Player")}
      ></iframe>
    `:m}static get styles(){return[f`
        :host {
          display: block;
          width: 100%;
          height: 100%;
        }
      `]}};i([n({type:String,reflect:!0})],s.prototype,"iaUrn",2);i([n({type:Boolean,reflect:!0})],s.prototype,"display",2);i([n({type:String})],s.prototype,"baseHost",2);i([p("iframe")],s.prototype,"iframe",2);s=i([c("ia-music-youtube-player"),d()],s);
