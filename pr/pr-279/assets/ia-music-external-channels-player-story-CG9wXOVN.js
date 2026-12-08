import{r as u,n as y,e as k,c as T,i as v,A as f,b as h}from"./index-DgCIre1J.js";import{l as I}from"./localized-decorator-jcVA-6g2.js";import"./story-template-BHJh11oo.js";import"./ia-music-youtube-player-C9H_aE6K.js";import"./ia-music-spotify-player-dmB2zPSl.js";import{c as g}from"./channels-DT1qZ8sI.js";import{d as A}from"./download-url-CwtO5fl3.js";import{M as C}from"./metadata-response-CGBsuXYs.js";import{F as x}from"./task-DLI2rn50.js";import"./syntax-highlighter-CIUakjXU.js";import"./theme-styles-DKJTT3QU.js";import"./ia-icon-label-CCg7Yoqc.js";import"./style-map-DSCRtTuz.js";import"./review-C9IUDj32.js";import"./memoize-decorator-Bcs06flF.js";import"./string-k5nQQhs7.js";import"./byte-Dx-GOKpv.js";var F=Object.defineProperty,$=Object.getOwnPropertyDescriptor,o=(i,e,a,s)=>{for(var r=s>1?void 0:s?$(e,a):e,l=i.length-1,t;l>=0;l--)(t=i[l])&&(r=(s?t(e,a,r):t(r))||r);return s&&r&&F(e,a,r),r};let n=class extends v{constructor(){super(...arguments),this.selectedChannel=""}updated(i){i.has("album")&&this.album&&this.dispatchAlbumInfo(),i.has("selectedChannel")&&this.selectedChannel&&this.album&&this.updateToSelectedChannel(),i.has("selectedTrack")&&this.selectedTrack&&this.dispatchSelectedTrack()}dispatchSelectedTrack(){this.dispatchEvent(new CustomEvent("externalChannelsSelectedTrack",{detail:{track:this.selectedTrack}}))}dispatchAlbumInfo(){this.dispatchEvent(new CustomEvent("externalChannelsPlayerLoaded",{detail:{album:this.album,spotifyTracks:this.album?.spotifyTracks||[],youtubeTracks:this.album?.youtubeTracks||[]}}))}onTracklistClickCallback(i){this.currentTrackNum=i+1;let e=this.album?.tracks.find(a=>a.track===this.currentTrackNum);this.selectedChannel===g.spotify?e=this.album?.spotifyTracks.find(s=>s.track===this.currentTrackNum)??this.album?.spotifyTracks[0]:this.selectedChannel===g.youtube&&(e=this.album?.youtubeTracks.find(s=>s.track===this.currentTrackNum)??this.album?.youtubeTracks[0]),this.selectedTrack=e}static iaTracklist(i){return i.filter(e=>Number.isInteger(e.track)).map(e=>Number(e.track)-1)}updateToSelectedChannel(){if(this.selectedChannel==="youtube"){const i=this.album.youtubeTracks||[];i.length&&this.playerApi?.headless(n.iaTracklist(i),e=>this.onTracklistClickCallback(e))}else if(this.selectedChannel==="spotify"){const i=this.album?.spotifyTracks||[];i.length&&this.playerApi?.headless(n.iaTracklist(i),e=>this.onTracklistClickCallback(e))}else this.playerApi?.headless()}render(){if(!(this.selectedChannel==="youtube"||this.selectedChannel==="spotify"))return f;if(this.selectedChannel==="spotify"){const e=this.album?.spotifyTracks.find(a=>a?.track===this.selectedTrack?.track);if(e)return h`
          <ia-music-spotify-player
            .iaUrn=${e?.spotifyId}
          ></ia-music-spotify-player>
        `}else if(this.selectedChannel==="youtube"){const e=this.album?.youtubeTracks.find(a=>a.track===this.selectedTrack?.track);if(e)return h`
          <ia-music-youtube-player
            .iaUrn=${e.youtubeId}
          ></ia-music-youtube-player>
        `}return f}};o([y({type:String,attribute:!0,reflect:!0})],n.prototype,"selectedChannel",2);o([y({type:Object})],n.prototype,"playerApi",2);o([y({type:Object})],n.prototype,"album",2);o([y({type:Object})],n.prototype,"selectedTrack",2);o([u()],n.prototype,"currentTrackNum",2);o([k("ia-music-spotify-player")],n.prototype,"spotifyPlayer",2);o([k("ia-music-youtube-player")],n.prototype,"youtubePlayer",2);n=o([T("ia-music-external-channels-player"),I()],n);class _ extends x{constructor(e,a="archive.org"){super(e),this.isSegmented=!1,this.details=null,this.orig="",this.image="",this.duration=0,this.sources=[],this._playlistTrack=null,this.details=e.details,this.baseHost=a}get private(){return super.private??!1}setPlaylistInfo(e){this._playlistTrack=e,this.orig=e.orig,this.image=e.image,this.duration=e.duration,this.sources=e.sources}get url(){return`https://${this.baseHost}/${this.name}`}get title(){return this._playlistTrack?.title||this?.title||this.name}get youtubeId(){return this.externalIds.find(e=>e.match(/youtube/gi))||""}get spotifyId(){return this.externalIds.find(e=>e.match(/spotify/gi))||""}get externalIds(){return Array.isArray(this.rawValue["external-identifier"])?this.rawValue["external-identifier"]:[this.rawValue["external-identifier"]||""]}}class w{constructor(e,a){this.tracks=[],this.images=[],this.linerNotes=[],this.tracksAreSegmented=!1,this.baseHost="archive.org",this.relatedFiles=[],this.rawPlaylistTracks=[],this.item=new C(e),this.rawPlaylistTracks=a,this.tracks=a,this.filterFiles(this.item.files)}get title(){return this.item.metadata?.title?.values.join("; ")||""}get creator(){return this.item.metadata?.creator?.values?this.item.metadata?.creator?.values.join("; "):this.item.metadata.rawMetadata?.artist?this.item.metadata.rawMetadata?.artist:""}get youtubeId(){return this.externalIds.find(e=>e.match(/youtube/gi))||""}get spotifyId(){return this.externalIds.find(e=>e.match(/spotify/gi))||""}get externalIds(){if(!this.item.metadata.rawMetadata)return[""];const e=this.item.metadata.external_identifier;return e?.values?.length?e.values:[e?.value||""]}get youtubeTracks(){const e=this.tracks.filter(a=>a.youtubeId);return this.albumTrackOption("yt")!==void 0&&e.unshift(this.albumTrackOption("yt")),e}get spotifyTracks(){const e=this.tracks.filter(a=>a.spotifyId);return this.albumTrackOption("sp")!==void 0&&e.unshift(this.albumTrackOption("sp")),e}get albumImage(){const e=this.images.find(t=>t.format==="Item Image"),a=this.item.metadata.identifier??"",s=`https://${this.baseHost}`,r=t=>A(a,t,s);if(e)return r(e.name);const l=this.images.find(t=>{const m=["Item Image","JPEG Thumb"];return t.source==="original"&&!m.includes(t.format)});return r(l?l.name:"__ia_thumb.jpg")}albumTrackOption(e){const a={title:"Full Album",orig:"",image:"",duration:"-- : --",track:0,iaTrackNum:-1,sources:[]};if(e==="yt"&&this.youtubeId)return{...a,youtubeId:this.youtubeId};if(e==="sp"&&this.spotifyId)return{...a,spotifyId:this.spotifyId}}isAlbumRelatedFile(e){return!!e.name.match(/.(ffp|md5)$/g)?.length&&!!e.original?.length&&e.source==="derivative"}isValidAudioFile(e=""){return!!e.match(/(mp3|ogg|flac|m4a|wma|aiff|aac|aa|ra|ram|shn|wav|wave|opus)$/gi)?.length}isValidImageFile(e=""){return!!e.match(/.(png|jpg|jpeg)$/gi)?.length}isValidImageFileFormat(e=""){return!!e.match(/(png|jpg|jpeg)/gi)?.length}isValidSegmentFile(e=""){return!!e.match(/_segments.(json|xml)$/gi)?.length}isSpectrogram(e=""){return!!e.match(/spectrogram/gi)?.length}isSampleMP3(e=""){return!!e.match(/_sample\.mp3$/gi)?.length}hasScannedLinerNotes(e=""){return!!e.match(/_jp2.(zip|tar)/gi)?.length}filterFiles(e){const a=[],s={};e.forEach(l=>{const t=l.rawValue,m=this.isValidAudioFile(t.name);if(this.isAlbumRelatedFile(t)){this.relatedFiles.push(t);return}if(this.isValidSegmentFile(t.name)&&(this.tracksAreSegmented=!0,this.relatedFiles.push(t),t.original&&this.isValidAudioFile(t.name)&&!s[t.original]&&(s[t.original]={primary:void 0,spectrogram:void 0,related:[],sampleMp3:void 0,fullMp3:void 0})),t.source==="original"&&!s[t.name]&&m&&(s[t.name]={primary:void 0,spectrogram:void 0,related:[],sampleMp3:void 0,fullMp3:void 0}),t.original&&this.isValidAudioFile(t.original)&&!s[t.original]&&(s[t.original]={primary:void 0,spectrogram:void 0,related:[],sampleMp3:void 0,fullMp3:void 0}),this.hasScannedLinerNotes(t.name)&&this.linerNotes.push(t),this.isValidImageFile(t.name)){t.original&&this.isValidAudioFile(t.original)?s[t.original].spectrogram=t:a.push(t);return}if(t.original&&this.isValidAudioFile(t.original)&&!this.isValidAudioFile(t.name)){s[t.original].related.push(t);return}if(!this.isValidAudioFile(t.name)||!this.isValidImageFile(t.name)&&!this.isValidAudioFile(t.name))return;const p=this.isValidSegmentFile(t.original)&&this.isValidAudioFile(t.name);if(t.source==="original"&&this.isValidAudioFile(t.name)||p){s[t.name]||(s[t.name]={primary:void 0,spectrogram:void 0,related:[],sampleMp3:void 0,fullMp3:void 0}),s[t.name].primary=t;return}if(t.name.match(/_sample\.mp3$/)?.length&&t.original){s[t.original].sampleMp3=new x(t);return}this.isValidAudioFile(t.name)&&!this.isSampleMP3(t.name)&&this.isValidAudioFile(t.original)&&t.original&&(t.name.match(/.mp3$/)?.length?s[t.original].fullMp3=t:s[t.original].related.push(t))}),this.images=a;const r=[];this.tracks.forEach((l,t)=>{const m=s[l.orig].primary,p=new _({...l,...m,details:s[l.orig]},"archive.org");p.setPlaylistInfo(l),r[t]=p}),this.tracks=r}}var S=Object.defineProperty,V=Object.getOwnPropertyDescriptor,d=(i,e,a,s)=>{for(var r=s>1?void 0:s?V(e,a):e,l=i.length-1,t;l>=0;l--)(t=i[l])&&(r=(s?t(e,a,r):t(r))||r);return s&&r&&S(e,a,r),r};const b=[{label:"Kenny Mehler, Live at Indian Ledge Park (Spotify)",id:"KM2010-09-10",channel:"spotify"},{label:"Swing Man, Jack McVea (YouTube)",id:"78_swing-man_jack-mcvea-and-his-orchestra-sammy-yates-yates-woode_gbia0043740a",channel:"youtube"}];let c=class extends v{constructor(){super(...arguments),this.itemIndex=0,this.channel="",this.loadError="",this.tracklist=[],this.playerApi={headless:(i,e)=>{this.tracklist=i??[],this.onTrackSelected=e}}}connectedCallback(){super.connectedCallback(),this.loadItem()}async loadItem(){const{id:i,channel:e}=b[this.itemIndex];this.album=void 0,this.tracklist=[],this.channel="",this.loadError="";try{const[a,s]=await Promise.all([fetch(`https://archive.org/metadata/${i}`).then(r=>r.json()),fetch(`https://archive.org/embed/${i}?output=json`).then(r=>r.json())]);this.album=new w(a,s),this.channel=e}catch{this.loadError=`Couldn't load ${i}`}}render(){return h`
      <story-template
        elementTag="ia-music-external-channels-player"
        elementClassName="IAMusicExternalChannelsPlayer"
        importPath="ia-music-player/ia-music-external-channels-player"
        .customExampleUsage=${this.exampleUsage}
      >
        <div slot="demo">
          ${this.loadError?h`<p>${this.loadError}</p>`:f}
          <ia-music-external-channels-player
            .album=${this.album}
            .playerApi=${this.playerApi}
            selectedChannel=${this.channel}
          ></ia-music-external-channels-player>
          <p>Tracks listed through <code>playerApi.headless</code>:</p>
          <ul>
            ${this.tracklist.map(i=>h`
                <li>
                  <button @click=${()=>this.onTrackSelected?.(i)}>
                    Track ${i+1}
                  </button>
                </li>
              `)}
          </ul>
        </div>

        <form slot="settings">
          <table>
            <tr>
              <td><label for="settings__item">Item</label></td>
              <td>
                <select
                  id="settings__item"
                  @change=${i=>{this.itemIndex=Number(i.target.value),this.loadItem()}}
                >
                  ${b.map((i,e)=>h`<option value=${e}>${i.label}</option>`)}
                </select>
              </td>
            </tr>
            <tr>
              <td><label for="settings__channel">Channel</label></td>
              <td>
                <select
                  id="settings__channel"
                  .value=${this.channel}
                  @change=${i=>{this.channel=i.target.value}}
                >
                  <option value="">none</option>
                  <option value="spotify">spotify</option>
                  <option value="youtube">youtube</option>
                </select>
              </td>
            </tr>
          </table>
        </form>

        <div slot="usage-notes">
          <p>
            Shows the Spotify or YouTube player for the selected channel and the
            album's tracks. Give it an <code>Album</code> built from an item's
            metadata and playlist, plus a <code>playerApi</code> with a
            <code>headless(tracklist, onTrackSelected)</code> method that lists
            the tracks. It fires <code>externalChannelsPlayerLoaded</code> when
            the album is set and <code>externalChannelsSelectedTrack</code> when
            a track is picked.
          </p>
        </div>
      </story-template>
    `}get exampleUsage(){return`<ia-music-external-channels-player
  selectedChannel="spotify"
  .album=\${this.album}
  .playerApi=\${this.playerApi}
></ia-music-external-channels-player>`}};d([u()],c.prototype,"itemIndex",2);d([u()],c.prototype,"channel",2);d([u()],c.prototype,"album",2);d([u()],c.prototype,"loadError",2);d([u()],c.prototype,"tracklist",2);c=d([T("ia-music-external-channels-player-story"),I()],c);export{c as IAMusicExternalChannelsPlayerStory};
