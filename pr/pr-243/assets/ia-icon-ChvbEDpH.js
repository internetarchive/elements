import{i as l,A as p,b as h,t as d,a as v,n as f,c as m}from"./index-DpfjwzTc.js";import"./tokens-BOiRzzK8.js";var u=Object.defineProperty,g=Object.getOwnPropertyDescriptor,a=(t,i,n,o)=>{for(var r=o>1?void 0:o?g(i,n):i,e=t.length-1,c;e>=0;e--)(c=t[e])&&(r=(o?c(i,n,r):c(r))||r);return o&&r&&u(i,n,r),r};const b=/['"\\()\n\r\f]/g;function S(t){return t.replace(b,i=>`%${i.charCodeAt(0).toString(16).toUpperCase().padStart(2,"0")}`)}let s=class extends l{constructor(){super(...arguments),this.src=""}render(){if(!this.src)return p;const t=S(this.src);return h`
      <div
        class="icon masked"
        part="icon"
        style="mask-image: url('${t}')"
      ></div>
      <img class="icon fallback" part="icon" src=${this.src} alt="" />
    `}static get styles(){return[d,v`
        :host {
          --icon-height--: var(--icon-height);
          --icon-width--: var(--icon-width);
          --icon-color--: var(--icon-color);
          --icon-filter--: var(--icon-filter);
          --icon-transition--: var(--icon-transition);
        }

        .icon {
          height: var(--icon-height--);
          width: var(--icon-width--);
          filter: var(--icon-filter--);
        }

        .icon.masked {
          display: none;
        }

        /* Icons inherit font color when possible */
        @supports (mask-image: url()) and (background: currentColor) {
          .icon.masked {
            display: block;
            mask-repeat: no-repeat;
            /* Scale the icon to fit the box, whatever its aspect ratio */
            mask-size: contain;
            mask-position: center;
            background: var(--icon-color--);
            filter: none;
            transition: var(--icon-transition--);
          }

          .icon.fallback {
            display: none;
          }
        }
      `]}};a([f({type:String})],s.prototype,"src",2);s=a([m("ia-icon")],s);export{s as IAIcon};
