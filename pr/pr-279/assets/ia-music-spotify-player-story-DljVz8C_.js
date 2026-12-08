import{i as n,b as m,r as u,c as y}from"./index-DgCIre1J.js";import{l as f}from"./localized-decorator-jcVA-6g2.js";import"./story-template-BHJh11oo.js";import"./ia-music-spotify-player-dmB2zPSl.js";import"./syntax-highlighter-CIUakjXU.js";import"./theme-styles-DKJTT3QU.js";var c=Object.defineProperty,d=Object.getOwnPropertyDescriptor,l=(e,r,s,i)=>{for(var t=i>1?void 0:i?d(r,s):r,a=e.length-1,o;a>=0;a--)(o=e[a])&&(t=(i?o(r,s,t):o(t))||t);return i&&t&&c(r,s,t),t};const U="urn:spotify:artist:4N1Sigw37UfElIUUR981QS";let p=class extends n{constructor(){super(...arguments),this.iaUrn=U}render(){return m`
      <story-template
        elementTag="ia-music-spotify-player"
        elementClassName="IAMusicSpotifyPlayer"
        importPath="ia-music-player/ia-music-spotify-player"
        .customExampleUsage=${this.exampleUsage}
      >
        <div slot="demo">
          <ia-music-spotify-player
            .iaUrn=${this.iaUrn}
          ></ia-music-spotify-player>
        </div>

        <form slot="settings">
          <table>
            <tr>
              <td><label for="settings__urn">IA Spotify urn</label></td>
              <td>
                <input
                  type="text"
                  id="settings__urn"
                  size="42"
                  .value=${this.iaUrn}
                  @input=${e=>{this.iaUrn=e.target.value}}
                />
              </td>
            </tr>
          </table>
        </form>

        <div slot="usage-notes">
          <p>
            Embeds the Spotify player for an item's
            <code>external-identifier</code> urn, like
            <code>urn:spotify:track:...</code> or
            <code>urn:spotify:album:...</code>. Anything that isn't a Spotify
            urn shows an error message.
          </p>
        </div>
      </story-template>
    `}get exampleUsage(){return`<ia-music-spotify-player
  iaUrn="${this.iaUrn}"
></ia-music-spotify-player>`}};l([u()],p.prototype,"iaUrn",2);p=l([y("ia-music-spotify-player-story"),f()],p);export{p as IAMusicSpotifyPlayerStory};
