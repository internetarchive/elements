import{n as l,e as c,c as y,i as m,b as f,m as h,a as u}from"./index-DgCIre1J.js";import{l as d}from"./localized-decorator-jcVA-6g2.js";var g=Object.defineProperty,U=Object.getOwnPropertyDescriptor,n=(r,e,a,i)=>{for(var t=i>1?void 0:i?U(e,a):e,o=r.length-1,p;o>=0;o--)(p=r[o])&&(t=(i?p(e,a,t):p(t))||t);return i&&t&&g(e,a,t),t};let s=class extends m{constructor(){super(...arguments),this.iaUrn=""}get spotifyUrl(){return!this.iaUrn||!this.iaUrn.match(/urn:spotify:/g)?"":`https://open.spotify.com/embed/${this.iaUrn.replace(/urn:spotify:/g,"").replace(/:/g,"/")}`}render(){const r=this.spotifyUrl;return r?f`
      <iframe
        id="embed-iframe"
        src="${r}"
        width="100%"
        height="80"
        frameborder="0"
        allowtransparency="true"
        allow="encrypted-media"
        title=${h("Spotify Player")}
      ></iframe>
    `:f`<h3>Invalid Spotify URI: ${this.iaUrn}</h3>`}static get styles(){return[u`
        :host {
          display: block;
          width: 100%;
          height: 100%;
        }
      `]}};n([l({type:String,attribute:!0,reflect:!0})],s.prototype,"iaUrn",2);n([c("iframe")],s.prototype,"iframe",2);s=n([y("ia-music-spotify-player"),d()],s);
