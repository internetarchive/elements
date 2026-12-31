import{a as $,i as D,b as p,A as b,c as E,r as m,d as N}from"./index-D7X_7eEh.js";import{t as O}from"./ia-av-player-BqzsegQL.js";import"./story-template-BcFQyZV4.js";import{d as o}from"./download-url-CwtO5fl3.js";import{b as P,a as F,s as I}from"./spring-2aY3RUYJ.js";import"./localized-decorator-7yx5t65K.js";import"./ia-status-indicator-BNw5kHZG.js";import"./mediatype-web-Dp0f4bHA.js";import"./ia-waveform-progress-Cgl89qKb.js";import"./thumbnails-BPXxEpEK.js";import"./ia-transcript-view-D2uXH1Nc.js";import"./if-defined-Bbf3WWw5.js";import"./ia-scrubber-bar-l5muUo6f.js";import"./scrubber-previous-section-V0gTzloE.js";import"./query-all-B6V7szgP.js";import"./keyed-C4b0EA7f.js";import"./caret-open-QhAyyXdc.js";import"./models-B9qhYkK2.js";import"./when-CI7b_ccM.js";import"./syntax-highlighter-B_3NKl-S.js";const M="Fake TV",x=500,T=500,R=60;class j{constructor(t){this.deviceName=M,this.listener=()=>{},this.rate=1,this.state={currentTime:0,duration:0,paused:!0,buffering:!1,ended:!1,volume:.7,muted:!1},this.lengthOf=t}load(t,a){return this.stopClock(),Object.assign(this.state,{currentTime:t.startTime,duration:this.lengthOf(t.url)??R,paused:!a,ended:!1}),new Promise(s=>{setTimeout(()=>{s(),setTimeout(()=>this.startClock())},x)})}play(){this.set({paused:!1})}pause(){this.set({paused:!0})}seekTo(t){this.set({currentTime:t,ended:!1})}setVolume(t){this.set({volume:t})}setMuted(t){this.set({muted:t})}setRate(t){this.rate=t}onState(t){this.listener=t}onEnd(){}end(){this.stopClock()}set(t){Object.assign(this.state,t),this.report()}report(){this.listener({...this.state})}startClock(){this.stopClock(),this.report(),this.timer=setInterval(()=>this.tick(),T)}stopClock(){clearInterval(this.timer)}tick(){const{paused:t,ended:a,currentTime:s,duration:r}=this.state;if(t||a)return;const i=s+T/1e3*this.rate;this.set({currentTime:Math.min(i,r),ended:i>=r})}}const U=e=>({connect:async()=>(await new Promise(t=>setTimeout(t,x)),new j(e))});class V extends EventTarget{async watchAvailability(t){return t(!0),1}async cancelWatchAvailability(){}}function L(){const e=HTMLMediaElement.prototype,t=["remote","webkitShowPlaybackTargetPicker"],a=t.map(r=>Object.getOwnPropertyDescriptor(e,r)),s=new V;return Object.defineProperty(e,t[0],{configurable:!0,get:()=>s}),Object.defineProperty(e,t[1],{configurable:!0,value:void 0}),()=>{t.forEach((r,i)=>{const h=a[i];h?Object.defineProperty(e,r,h):delete e[r]})}}const H=/^((?:[a-z]+:\/\/[^/]*)?)\/[^/]+/i;function g(e,t,a){return o(e,t,a).replace(H,"$1/cors")}const v=""+new URL("test-card-uyHEOctY.webm",import.meta.url).href,A=(e,t,a)=>[{url:o(e,t),mimetype:"audio/mpeg"},{url:o(e,a),mimetype:"audio/ogg"}],w=(e,t)=>[["_512kb.mp4","video/mp4",320,240],[".mp4","video/mp4",640,480]].map(([a,s,r,i])=>({url:o(e,`${t}${a}`),mimetype:s,width:r,height:i})),C=(e,t)=>[{url:g(e,t),label:"English (AI)",lang:"en"}],W=[["en","English"],["de","Deutsch"],["es","Español"],["fr","Français"],["it","Italiano"],["nl","Nederlands"],["pl","Polski"],["pt","Português"],["ru","Русский"]],z=[["1935The39Steps","The 39 Steps",70],["1940ForeignCorrespondent","Foreign Correspondent",142],["1940Rebecca","Rebecca",141],["1942Saboteur","Saboteur",116],["1943ShadowOfADoubt","Shadow of a Doubt",83],["1945Spellbound","Spellbound",123],["1946Notorious","Notorious",123],["1948Rope","Rope",146],["1950StageFright","Stage Fright",165],["1953IConfess","I Confess",168],["1954DialM","Dial M For Murder",157],["1954RearWindow","Rear Window",163],["1955ToCatchAThief","To Catch a Thief",131],["1956ManWhoKnewTooMuch","The Man Who Knew Too Much",127],["1956WrongMan","The Wrong Man",147],["1958Vertigo","Vertigo",139],["1959NorthByNorthwest","North by Northwest",134],["1960Psycho","Psycho",390],["1963TheBirds","The Birds",312],["1964Marnie","Marnie",285],["1966TornCurtain","Torn Curtain",177],["1969Topaz","Topaz",183],["1972Frenzy","Frenzy",175],["1976FamilyPlot","Family Plot",74],["1984HitchcockReissues","Alfred Hitchcock Classic Reissues 1984",375]],B=[["01-02","1 Laying Plans - 2 Waging War",506],["03-04","3 Attack By Stratagem - 4 Tactical Dispositions",465],["05-06","5 Energy - 6 Weak Points and Strong",636],["07-08","7 Maneuvering - 8 Variation in Tactics",530],["09-10","9 The Army on the March - 10 Terrain",882],["11","11 The Nine Situations",776],["12-13","12 The Attack By Fire - 13 The Use of Spies",539]],K=[["01-03","Chapters 1-3",1132],["04-05","Chapters 4-5",865],["06","Chapter 6",777],["07","Chapter 7",638],["08","Chapter 8",819],["09","Chapter 9",701],["10-11","Chapters 10-11",1563],["12-13","Chapters 12-13",901],["14-15","Chapters 14-15",997],["16-17","Chapters 16-17",1831],["18-19","Chapters 18-19",2853],["20","Chapter 20",750],["21-22","Chapters 21-22",1643],["23-25","Chapters 23-25",2269],["26","Chapter 26",740],["27","Chapter 27",419],["28-29","Chapters 28-29",1590],["30","Chapter 30",402],["31","Chapter 31",526],["32-33","Chapters 32-33",1140],["34-35","Chapters 34-35",2158],["36-37","Chapters 36-37",1414],["38-39","Chapters 38-39",1030],["40-41","Chapters 40-41",1677],["42-43","Chapters 42-43",2624],["44-45","Chapters 44-45",1470],["46","Chapter 46",1191],["47-48","Chapters 47-48",2320],["49","Chapter 49",935],["50-51","Chapters 50-51",1379],["52-53f","Chapters 52-53",2287],["54","Chapter 54",632],["55","Chapter 55",956],["56-57","Chapters 56-57",1714],["58","Chapter 58",908],["59","Chapter 59",919],["60-61","Chapters 60-61",1035]],n={item:"78_mary-of-argyle_colin-omore-nelson-jefferys_gbia0079739a",base:"Mary of Argyle - Colin O'More - Nelson - Jefferys"},l=(e,t,a)=>({src:o(e,t),sizes:a,type:"image/jpeg"}),u=[{src:"https://archive.org/offshoot_assets/apple-touch-icon.png",sizes:"180x180",type:"image/png"},{src:"https://archive.org/images/glogo.png",sizes:"79x79",type:"image/png"}],S=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="60" viewBox="0 0 800 60" preserveAspectRatio="none"><path fill-rule="evenodd" d="M0 0H800V60H0Z${Array.from({length:200},(e,t)=>{const a=4+Math.abs(Math.sin(t/3)*24+Math.sin(t/11)*24);return`M${t*4} ${30-a/2}h3v${a}h-3Z`}).join("")}"/></svg>`)}`,_=(e,t,a,s)=>({id:t,title:a,duration:s,sources:A(e,`${t}_64kb.mp3`,`${t}.ogg`),waveformUrl:o(e,`${t}.png`)}),y=[{key:"album",name:"Album",albumTitle:"The Art of War",artist:"Sun Tzu",artwork:[l("art_of_war_librivox","Art_War_1107.jpg","300x300"),l("art_of_war_librivox","Art_War_1107_thumb.jpg","192x192")],tracks:B.map(([e,t,a])=>_("art_of_war_librivox",`art_of_war_${e}_sun_tzu`,t,a))},{key:"single",name:"Single track",albumTitle:"I Have a Dream",artist:"Dr. Martin Luther King Jr.",artwork:u,tracks:[{id:"MLKDream",title:"I Have a Dream",duration:987,sources:A("MLKDream","MLKDream.mp3","MLKDream.ogg"),waveformUrl:o("MLKDream","MLKDream.png")}]},{key:"formats",name:"Two formats",albumTitle:"Democracy Now! November 25, 1997",artist:"DN Studios",artwork:u,tracks:["mp3","ogg"].map(e=>({id:e,title:`Democracy Now! (${e.toUpperCase()} only)`,duration:3525,sources:[{url:o("dn1997-1125",`dn1997-1125.${e}`),mimetype:e==="mp3"?"audio/mpeg":"audio/ogg"}],waveformUrl:o("dn1997-1125","dn1997-1125.png")}))},{key:"long",name:"Long album",albumTitle:"Pride and Prejudice",artist:"Jane Austen",artwork:[l("pride_and_prejudice_librivox","Pride_Prejudice_1104.jpg","300x300"),l("pride_and_prejudice_librivox","Pride_Prejudice_1104_thumb.jpg","150x150")],tracks:K.map(([e,t,a])=>{const s=`prideandprejudice_${e}_austen`;return _("pride_and_prejudice_librivox",s,t,a)})},{key:"lyrics",name:"Lyrics",albumTitle:"Mary of Argyle",artist:"Colin O'More",artwork:[l(n.item,`${n.item}_itemimage.jpg`,"1680x1680"),l(n.item,`${n.item}_thumb.jpg`,"192x192")],transcriptLabel:"Lyrics (AI)",tracks:[{id:"mary-of-argyle",title:"Mary of Argyle",duration:185,sources:[{url:o(n.item,`${n.base}.mp3`),mimetype:"audio/mpeg"}],waveformUrl:o(n.item,`${n.base}.png`),transcriptUrl:g(n.item,`${n.base}.asr.vtt`)}]},{key:"film",name:"Film",albumTitle:"A Case of Spring Fever",artist:"Handy (Jam) Organization",mediaType:"video",thumbnailsFrom:"CaseofSp1940",tracks:[{id:"CaseofSp1940",title:"A Case of Spring Fever",duration:497,sources:w("CaseofSp1940","CaseofSp1940"),posterUrl:o("CaseofSp1940","CaseofSp1940.thumbs/CaseofSp1940_000030.jpg"),artwork:[l("CaseofSp1940","CaseofSp1940.thumbs/CaseofSp1940_000030.jpg","160x110")],captions:C("CaseofSp1940","CaseofSp1940.asr.vtt"),transcriptUrl:g("CaseofSp1940","CaseofSp1940.asr.vtt")}]},{key:"videos",name:"Video playlist",albumTitle:"Hitchcock Trailers",artist:"Alfred Hitchcock",mediaType:"video",thumbnailsFrom:"HitchcockTrailers",tracks:z.map(([e,t,a])=>({id:e,title:t,duration:a,sources:w("HitchcockTrailers",e),posterUrl:o("HitchcockTrailers",`HitchcockTrailers.thumbs/${e}_000001.jpg`),artwork:[l("HitchcockTrailers",`HitchcockTrailers.thumbs/${e}_000001.jpg`,"160x110")],captions:C("HitchcockTrailers",`${e}.asr.srt`)}))},{key:"languages",name:"Captions in nine languages",albumTitle:"Sintel",artist:"Blender Foundation",mediaType:"video",thumbnailsFrom:"sintel_202409",tracks:[{id:"Sintel/Sintel",title:"Sintel",duration:888,sources:[{url:o("sintel_202409","Sintel/Sintel.ia.mp4"),mimetype:"video/mp4",width:1024,height:436}],posterUrl:o("sintel_202409","sintel_202409.thumbs/Sintel/Sintel_000245.jpg"),artwork:[l("sintel_202409","Sintel/poster.jpg","1143x486"),l("sintel_202409","sintel_202409.thumbs/Sintel/Sintel_000245.jpg","720x306")],captions:W.map(([e,t])=>({url:g("sintel_202409",`Sintel/Sintel.${e}.srt`),label:t,lang:e}))}]},{key:"offline-video",name:"Offline video",albumTitle:"Bundled clips",artist:"Internet Archive",artwork:u,mediaType:"video",tracks:[...["one","two"].map(e=>({id:e,title:`Test card ${e}`,duration:3,sources:[{url:v,mimetype:"video/webm"}]})),{id:"broken",title:"A broken file",sources:[{url:"data:video/webm;base64,AAAA",mimetype:"video/webm"}]}]},{key:"offline-end",name:"Offline end screen",albumTitle:"Bundled clips",artist:"Internet Archive",artwork:u,mediaType:"video",tracks:["one","two"].map(e=>({id:e,title:`Test card ${e}`,duration:3,sources:[{url:v,mimetype:"video/webm"}]}))},{key:"offline",name:"Offline",albumTitle:"Bundled clips",artist:"Internet Archive",artwork:u,tracks:[{id:"arrow",title:"Arrow",sources:[{url:$,mimetype:"audio/mpeg"},{url:P,mimetype:"audio/ogg"}],waveformUrl:S},{id:"spring",title:"Spring",sources:[{url:F,mimetype:"audio/mpeg"},{url:I,mimetype:"audio/ogg"}],waveformUrl:S},{id:"broken",title:"A broken file",sources:[{url:"data:audio/mpeg;base64,AAAA",mimetype:"audio/mpeg"}]}]}],k="album",J=[{id:"full",title:"[Full Album]"},...y.find(e=>e.key===k).tracks.map(({id:e,title:t,duration:a})=>({id:e,title:t,duration:a}))],G=[["DuckandC1951","Duck and Cover"],["Doctorin1946","Doctor in Industry (Part I)"],["Sleepfor1950","Sleep for Health"],["HealthYo1953","Health: Your Posture"],["JoanAvoi1947","Joan Avoids a Cold"],["EatforHe1954","Eat for Health"],["SpotNews1937","Spot News"],["FromtheG1954","From the Ground Up"],["HowtoGoP1954","How to Go Places"]];function Y(){const e=new URLSearchParams(location.search);return{item:y.find(a=>a.key===e.get("item"))??y.find(a=>a.key==="offline"),trackId:e.get("track")??void 0,seconds:Number(e.get("start"))||0}}const f=Y();function X(e,t){const a=new URL(location.href);return a.searchParams.set("item",e),a.searchParams.set("track",t),a.searchParams.delete("start"),a.href}var Z=Object.defineProperty,q=Object.getOwnPropertyDescriptor,d=(e,t,a,s)=>{for(var r=s>1?void 0:s?q(t,a):t,i=e.length-1,h;i>=0;i--)(h=e[i])&&(r=(s?h(t,a,r):h(r))||r);return s&&r&&Z(t,a,r),r};async function Q(e){const t=e.thumbnailsFrom,a=await fetch(`https://archive.org/metadata/${t}`),{files:s}=await a.json(),r=s.map(i=>i.name);return e.tracks.map(i=>({...i,thumbnails:O(t,r,i.id)}))}const ee=[1140,780,380],te=780,ae=5,re=[{label:"Back button seconds",propertyName:"backSeconds",defaultValue:10,inputType:"number"},{label:"Video controls hide delay (ms)",propertyName:"controlsHideDelay",defaultValue:2e3,inputType:"number"},{label:"Shuffle",propertyName:"shuffle",defaultValue:!1,inputType:"radio",radioOptions:[!0,!1]},{label:"Repeat",propertyName:"repeat",defaultValue:"off",inputType:"radio",radioOptions:["off","all","one"]},{label:"No shuffle button",propertyName:"noShuffle",defaultValue:!1,inputType:"radio",radioOptions:[!0,!1]},{label:"No repeat button",propertyName:"noRepeat",defaultValue:!1,inputType:"radio",radioOptions:[!0,!1]},{label:"No sleep timer",propertyName:"noSleepTimer",defaultValue:!1,inputType:"radio",radioOptions:[!0,!1]},{label:"No loop",propertyName:"noLoop",defaultValue:!1,inputType:"radio",radioOptions:[!0,!1]},{label:"Do not remember places",propertyName:"noResume",defaultValue:!1,inputType:"radio",radioOptions:[!0,!1]},{label:"Muted",propertyName:"muted",defaultValue:!1,inputType:"radio",radioOptions:[!0,!1]}],se=[{label:"Pill color",cssVariable:"--ia-theme-av-player-pill-color",defaultValue:"#000000",inputType:"color"},{label:"Played color",cssVariable:"--ia-theme-av-player-played-color",defaultValue:"#aaaaaa",inputType:"color"},{label:"Buffered color",cssVariable:"--ia-theme-av-player-buffered-color",defaultValue:"#999999",inputType:"color"},{label:"Caption color",cssVariable:"--ia-theme-av-player-caption-color",defaultValue:"#ffffff",inputType:"color"},{label:"Caption background",cssVariable:"--ia-theme-av-player-caption-background",defaultValue:"#000000",inputType:"color"},{label:"Selected track color",cssVariable:"--ia-theme-av-player-selected-track-color",defaultValue:"#00a1dd",inputType:"color"}],ie=p`<p>
  With an <code>itemId</code>, each track's place is kept in this browser for 30
  days. On the next visit the player opens as usual, and pressing Play returns
  to the track and place left, unless a track was picked first or the link says
  where to start. The settings menu turns that off or clears it.
</p>`;let c=class extends D{constructor(){super(...arguments),this.item=f.item,this.width=te,this.external=!1,this.previewed={},this.lookedUp=new Set,this.fakeAdapter=U(e=>this.lengthOf(e))}lengthOf(e){return this.item.tracks.find(t=>t.sources.some(a=>new URL(a.url,location.href).href===e))?.duration}toggleFakeDevice(){this.removeFakeDevice?(this.removeFakeDevice(),this.removeFakeDevice=void 0):this.removeFakeDevice=L()}disconnectedCallback(){super.disconnectedCallback(),this.removeFakeDevice&&this.toggleFakeDevice()}willUpdate(){this.loadThumbnails(this.item)}async loadThumbnails(e){if(!(!e.thumbnailsFrom||this.lookedUp.has(e.key))){this.lookedUp.add(e.key);try{const t=await Q(e);this.previewed={...this.previewed,[e.key]:t}}catch{}}}handleTrackChange(e){const t=e.target;t.shareUrl=X(this.item.key,e.detail.track.id)}get externalShown(){return this.external&&this.item.key===k}handleExternalSelect(e){this.picked=e.detail.track}get embedTemplate(){return p`<div slot="external" class="embed">
      <span>A stand-in for an embed</span>
      <strong>${this.picked?.title??"Nothing picked"}</strong>
    </div>`}jumpNearEnd(){const e=this.shadowRoot.querySelector("ia-av-player"),t=e.tracks[e.tracks.length-1];e.selectTrack(t.id),e.seekTo(Math.max((t.duration??0)-ae,0)),e.play()}get endScreenTemplate(){return p`<div slot="endscreen" class="related">
      ${G.map(([e,t])=>p`<a href="https://archive.org/details/${e}">
            <img
              src="https://archive.org/services/img/${e}"
              alt=""
              loading="lazy"
            />
            <span>${t}</span>
          </a>`)}
    </div>`}get playerTemplate(){const e=this.item===f.item;return p`<ia-av-player
      style="width: ${this.width}px"
      .itemId=${this.item.key}
      .initialTrackId=${e?f.trackId:void 0}
      .startTime=${e?f.seconds:0}
      .mediaType=${this.item.mediaType??"audio"}
      .tracks=${this.previewed[this.item.key]??this.item.tracks}
      .albumTitle=${this.item.albumTitle}
      .artist=${this.item.artist}
      .artwork=${this.item.artwork}
      .transcriptLabel=${this.item.transcriptLabel}
      .externalTracks=${this.externalShown?J:null}
      .externalTrackId=${this.picked?.id}
      .castAdapter=${this.removeFakeDevice?this.fakeAdapter:void 0}
      @trackchange=${this.handleTrackChange}
      @externaltrackselect=${this.handleExternalSelect}
    >
      ${this.embedTemplate} ${this.endScreenTemplate}
    </ia-av-player>`}render(){return p`
      <story-template
        elementTag="ia-av-player"
        elementClassName="IAAVPlayer"
        labs
        .propInputData=${{settings:re}}
        .styleInputData=${{settings:se}}
        .defaultUsageProps=${'.tracks=${[{ id: "1", title: "Track", sources: [{ url: "/track.mp3", mimetype: "audio/mpeg" }] }]}'}
      >
        <div slot="demo" class="stage">${this.playerTemplate}</div>

        <div slot="demo" class="choices">
          <span>Item</span>
          ${y.map(e=>p`<button
                aria-pressed=${e===this.item}
                @click=${()=>this.item=e}
              >
                ${e.name}
              </button>`)}
          ${this.item.key===k?p`<button
                aria-pressed=${this.external}
                @click=${()=>this.external=!this.external}
              >
                External
              </button>`:b}
          ${this.item.mediaType==="video"?p`<button @click=${this.jumpNearEnd}>
                Jump near the end
              </button>`:b}
          <button
            aria-pressed=${!!this.removeFakeDevice}
            @click=${this.toggleFakeDevice}
          >
            Fake cast device
          </button>
          <span>Width</span>
          ${ee.map(e=>p`<button
                aria-pressed=${e===this.width}
                @click=${()=>this.width=e}
              >
                ${e}px
              </button>`)}
        </div>

        <div slot="usage-notes">
          ${ie}
          <p>
            An audio or video player with a playlist. No media is downloaded
            until Play is pressed, only waveform images, posters and captions
            that are on by default. This page also reads a video item's file
            list, to find its thumbnails. Give each track its sources best
            first. The player takes the first one the browser says it can play,
            and moves to the next if it fails.
          </p>
          <p>
            Keys, while the controls have focus: Space or Enter plays and
            pauses, Left and Right seek, Up and Down change the volume, M mutes,
            and 0 to 9 jump through the track. F makes a video full screen and C
            turns its captions on and off. Right-click the controls to copy a
            link or list the keys.
          </p>
          <p>
            A track with a <code>transcriptUrl</code> gets a button that opens
            its lines, loaded the first time. Picking a line goes to it. With
            the keyboard, Up, Down, Home and End move between lines, Enter picks
            one and Escape closes the panel.
          </p>
          <p>
            A video's <code>endscreen</code> slot shows once its playlist has
            ended, or from its button, which pauses. The tiles here are the
            page's own.
          </p>
          <p>
            The system's media controls show each track's <code>artist</code>,
            <code>album</code> and <code>artwork</code>, else the player's
            <code>artist</code>, <code>albumTitle</code> and
            <code>artwork</code> or <code>artworkUrl</code>. A track's
            <code>posterUrl</code> comes before the player's pictures.
          </p>
          <p>
            The sleep timer is in the settings menu. It counts what has played,
            so pausing and seeking don't use it up, and end of track stops there
            even with repeat on.
            <code>setSleepTimer()</code> sets it from the page.
          </p>
          <p>
            To loop a section, mark its start and end in the settings menu or
            with the A and B keys, and clear it with X.
            <code>setLoop()</code> sets it from the page.
          </p>
          <p>
            While <code>externalTracks</code> is set, the player stays paused,
            shows the <code>external</code> slot in place of its controls, and
            lists those tracks. A row only fires
            <code>externaltrackselect</code>; the highlight follows
            <code>externalTrackId</code>. The album has a switch for it.
          </p>
          <p>
            The cast button shows when there's a device: AirPlay in Safari,
            otherwise the browser's Remote Playback, or the host's
            <code>castAdapter</code> where one is set. The player loads no cast
            script. "Fake cast device" tries the adapter without a device.
          </p>
          <p>
            This page reads <code>?item=</code>, <code>track=</code> and
            <code>start=</code> from the address, so a copied link reopens the
            same place.
          </p>
        </div>
      </story-template>
    `}static get styles(){return E`
      .stage {
        max-width: 100%;
        min-height: 465px;
        padding: 10px 0;
        background: linear-gradient(#3d3c32, #000);
        overflow-x: auto;
      }

      ia-av-player {
        max-width: 100%;
        margin: 0 auto;
      }

      .embed {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        height: 80px;
        border: 1px solid #999;
        color: #fff;
        font-family: Arial, sans-serif;
        font-size: 13px;
      }

      .related {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
        padding: 10px;
      }

      .related a {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        min-width: 0;
        color: inherit;
        font-size: 12px;
        text-align: center;
      }

      .related img {
        width: 100%;
        aspect-ratio: 4 / 3;
        object-fit: contain;
      }

      /* On a phone the player gets the screen's width, less 5px each side. */
      @media (max-width: 640px) {
        .stage {
          max-width: none;
          margin-inline: calc(50% - 50vw);
          padding-inline: 5px;
        }
      }

      .choices {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        margin-top: 8px;
      }

      button[aria-pressed='true'] {
        font-weight: bold;
      }
    `}};d([m()],c.prototype,"item",2);d([m()],c.prototype,"width",2);d([m()],c.prototype,"external",2);d([m()],c.prototype,"picked",2);d([m()],c.prototype,"previewed",2);d([m()],c.prototype,"removeFakeDevice",2);c=d([N("ia-av-player-story")],c);export{c as IAAVPlayerStory};
