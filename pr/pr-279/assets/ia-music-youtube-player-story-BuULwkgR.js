import{i as l,b as p,r as m,c as y}from"./index-DgCIre1J.js";import{l as c}from"./localized-decorator-jcVA-6g2.js";import"./story-template-BHJh11oo.js";import"./ia-music-youtube-player-C9H_aE6K.js";import"./syntax-highlighter-CIUakjXU.js";import"./theme-styles-DKJTT3QU.js";var b=Object.defineProperty,d=Object.getOwnPropertyDescriptor,n=(t,r,a,i)=>{for(var e=i>1?void 0:i?d(r,a):r,u=t.length-1,s;u>=0;u--)(s=t[u])&&(e=(i?s(r,a,e):s(e))||e);return i&&e&&b(r,a,e),e};const g="urn:youtube:IOO2dx0_cjk";let o=class extends l{constructor(){super(...arguments),this.iaUrn=g}render(){return p`
      <story-template
        elementTag="ia-music-youtube-player"
        elementClassName="IAMusicYouTubePlayer"
        importPath="ia-music-player/ia-music-youtube-player"
        .customExampleUsage=${this.exampleUsage}
      >
        <div slot="demo">
          <ia-music-youtube-player
            .iaUrn=${this.iaUrn}
          ></ia-music-youtube-player>
        </div>

        <form slot="settings">
          <table>
            <tr>
              <td><label for="settings__urn">IA YouTube urn</label></td>
              <td>
                <input
                  type="text"
                  id="settings__urn"
                  size="42"
                  .value=${this.iaUrn}
                  @input=${t=>{this.iaUrn=t.target.value}}
                />
              </td>
            </tr>
          </table>
        </form>

        <div slot="usage-notes">
          <p>
            Embeds the YouTube player for an item's
            <code>external-identifier</code> urn, like
            <code>urn:youtube:IOO2dx0_cjk</code>. The video starts playing when
            it loads. Anything that isn't a YouTube urn renders nothing.
          </p>
        </div>
      </story-template>
    `}get exampleUsage(){return`<ia-music-youtube-player
  iaUrn="${this.iaUrn}"
></ia-music-youtube-player>`}};n([m()],o.prototype,"iaUrn",2);o=n([y("ia-music-youtube-player-story"),c()],o);export{o as IAMusicYouTubePlayerStory};
