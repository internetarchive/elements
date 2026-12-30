import{a as $,i as x,b as n,A as y,c as _,r as h,d as D}from"./index-CO0m5341.js";import{t as E}from"./ia-av-player-jxaA-Y3M.js";import"./story-template-AYK7c88D.js";import{d as o}from"./download-url-CwtO5fl3.js";import{b as F,a as M,s as P}from"./spring-2aY3RUYJ.js";import"./localized-decorator-CribHle1.js";import"./ia-status-indicator-BVY2YmIa.js";import"./mediatype-web-U1oOmpYt.js";import"./ia-waveform-progress-BxEnZn_b.js";import"./thumbnails-B60bScvk.js";import"./ia-transcript-view-B-7iIOcn.js";import"./if-defined-Clrwvaml.js";import"./ia-scrubber-bar-D8dzatlh.js";import"./scrubber-previous-section-B4GRXftR.js";import"./query-all-CDQzqGa3.js";import"./keyed-UbZmFqnh.js";import"./caret-open-BZI7qEC4.js";import"./models-NO7_Qinl.js";import"./when-CI7b_ccM.js";import"./syntax-highlighter-DahXMwla.js";const I="Fake TV",S=500,k=500,R=60;class N{constructor(t){this.deviceName=I,this.listener=()=>{},this.rate=1,this.state={currentTime:0,duration:0,paused:!0,buffering:!1,ended:!1,volume:.7,muted:!1},this.lengthOf=t}load(t,a){return this.stopClock(),Object.assign(this.state,{currentTime:t.startTime,duration:this.lengthOf(t.url)??R,paused:!a,ended:!1}),new Promise(s=>{setTimeout(()=>{s(),setTimeout(()=>this.startClock())},S)})}play(){this.set({paused:!1})}pause(){this.set({paused:!0})}seekTo(t){this.set({currentTime:t,ended:!1})}setVolume(t){this.set({volume:t})}setMuted(t){this.set({muted:t})}setRate(t){this.rate=t}onState(t){this.listener=t}onEnd(){}end(){this.stopClock()}set(t){Object.assign(this.state,t),this.report()}report(){this.listener({...this.state})}startClock(){this.stopClock(),this.report(),this.timer=setInterval(()=>this.tick(),k)}stopClock(){clearInterval(this.timer)}tick(){const{paused:t,ended:a,currentTime:s,duration:r}=this.state;if(t||a)return;const i=s+k/1e3*this.rate;this.set({currentTime:Math.min(i,r),ended:i>=r})}}const O=e=>({connect:async()=>(await new Promise(t=>setTimeout(t,S)),new N(e))});class U extends EventTarget{async watchAvailability(t){return t(!0),1}async cancelWatchAvailability(){}}function L(){const e=HTMLMediaElement.prototype,t=["remote","webkitShowPlaybackTargetPicker"],a=t.map(r=>Object.getOwnPropertyDescriptor(e,r)),s=new U;return Object.defineProperty(e,t[0],{configurable:!0,get:()=>s}),Object.defineProperty(e,t[1],{configurable:!0,value:void 0}),()=>{t.forEach((r,i)=>{const p=a[i];p?Object.defineProperty(e,r,p):delete e[r]})}}const H=/^((?:[a-z]+:\/\/[^/]*)?)\/[^/]+/i;function u(e,t,a){return o(e,t,a).replace(H,"$1/cors")}const b=""+new URL("test-card-uyHEOctY.webm",import.meta.url).href,A=(e,t,a)=>[{url:o(e,t),mimetype:"audio/mpeg"},{url:o(e,a),mimetype:"audio/ogg"}],v=(e,t)=>[["_512kb.mp4","video/mp4",320,240],[".mp4","video/mp4",640,480],[".ogv","video/ogg",400,304]].map(([a,s,r,i])=>({url:o(e,`${t}${a}`),mimetype:s,width:r,height:i})),T=(e,t)=>[{url:u(e,t),label:"English (AI)",lang:"en"}],V=[["en","English"],["de","Deutsch"],["es","Español"],["fr","Français"],["it","Italiano"],["nl","Nederlands"],["pl","Polski"],["pt","Português"],["ru","Русский"]],j=[["1935The39Steps","The 39 Steps",70],["1940ForeignCorrespondent","Foreign Correspondent",142],["1940Rebecca","Rebecca",141],["1942Saboteur","Saboteur",116],["1943ShadowOfADoubt","Shadow of a Doubt",83],["1945Spellbound","Spellbound",123],["1946Notorious","Notorious",123],["1948Rope","Rope",146],["1950StageFright","Stage Fright",165],["1953IConfess","I Confess",168],["1954DialM","Dial M For Murder",157],["1954RearWindow","Rear Window",163],["1955ToCatchAThief","To Catch a Thief",131],["1956ManWhoKnewTooMuch","The Man Who Knew Too Much",127],["1956WrongMan","The Wrong Man",147],["1958Vertigo","Vertigo",139],["1959NorthByNorthwest","North by Northwest",134],["1960Psycho","Psycho",390],["1963TheBirds","The Birds",312],["1964Marnie","Marnie",285],["1966TornCurtain","Torn Curtain",177],["1969Topaz","Topaz",183],["1972Frenzy","Frenzy",175],["1976FamilyPlot","Family Plot",74],["1984HitchcockReissues","Alfred Hitchcock Classic Reissues 1984",375]],W=[["01-02","1 Laying Plans - 2 Waging War",506],["03-04","3 Attack By Stratagem - 4 Tactical Dispositions",465],["05-06","5 Energy - 6 Weak Points and Strong",636],["07-08","7 Maneuvering - 8 Variation in Tactics",530],["09-10","9 The Army on the March - 10 Terrain",882],["11","11 The Nine Situations",776],["12-13","12 The Attack By Fire - 13 The Use of Spies",539]],B=[["01-03","Chapters 1-3",1132],["04-05","Chapters 4-5",865],["06","Chapter 6",777],["07","Chapter 7",638],["08","Chapter 8",819],["09","Chapter 9",701],["10-11","Chapters 10-11",1563],["12-13","Chapters 12-13",901],["14-15","Chapters 14-15",997],["16-17","Chapters 16-17",1831],["18-19","Chapters 18-19",2853],["20","Chapter 20",750],["21-22","Chapters 21-22",1643],["23-25","Chapters 23-25",2269],["26","Chapter 26",740],["27","Chapter 27",419],["28-29","Chapters 28-29",1590],["30","Chapter 30",402],["31","Chapter 31",526],["32-33","Chapters 32-33",1140],["34-35","Chapters 34-35",2158],["36-37","Chapters 36-37",1414],["38-39","Chapters 38-39",1030],["40-41","Chapters 40-41",1677],["42-43","Chapters 42-43",2624],["44-45","Chapters 44-45",1470],["46","Chapter 46",1191],["47-48","Chapters 47-48",2320],["49","Chapter 49",935],["50-51","Chapters 50-51",1379],["52-53f","Chapters 52-53",2287],["54","Chapter 54",632],["55","Chapter 55",956],["56-57","Chapters 56-57",1714],["58","Chapter 58",908],["59","Chapter 59",919],["60-61","Chapters 60-61",1035]],d={item:"78_mary-of-argyle_colin-omore-nelson-jefferys_gbia0079739a",base:"Mary of Argyle - Colin O'More - Nelson - Jefferys"},w=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="60" viewBox="0 0 800 60" preserveAspectRatio="none"><path fill-rule="evenodd" d="M0 0H800V60H0Z${Array.from({length:200},(e,t)=>{const a=4+Math.abs(Math.sin(t/3)*24+Math.sin(t/11)*24);return`M${t*4} ${30-a/2}h3v${a}h-3Z`}).join("")}"/></svg>`)}`,C=(e,t,a,s)=>({id:t,title:a,duration:s,sources:A(e,`${t}_64kb.mp3`,`${t}.ogg`),waveformUrl:o(e,`${t}.png`)}),f=[{key:"album",name:"Album",albumTitle:"The Art of War",tracks:W.map(([e,t,a])=>C("art_of_war_librivox",`art_of_war_${e}_sun_tzu`,t,a))},{key:"single",name:"Single track",albumTitle:"I Have a Dream",tracks:[{id:"MLKDream",title:"I Have a Dream",duration:987,sources:A("MLKDream","MLKDream.mp3","MLKDream.ogg"),waveformUrl:o("MLKDream","MLKDream.png")}]},{key:"formats",name:"Two formats",albumTitle:"Democracy Now! November 25, 1997",tracks:["mp3","ogg"].map(e=>({id:e,title:`Democracy Now! (${e.toUpperCase()} only)`,duration:3525,sources:[{url:o("dn1997-1125",`dn1997-1125.${e}`),mimetype:e==="mp3"?"audio/mpeg":"audio/ogg"}],waveformUrl:o("dn1997-1125","dn1997-1125.png")}))},{key:"long",name:"Long album",albumTitle:"Pride and Prejudice",tracks:B.map(([e,t,a])=>{const s=`prideandprejudice_${e}_austen`;return C("pride_and_prejudice_librivox",s,t,a)})},{key:"lyrics",name:"Lyrics",albumTitle:"Mary of Argyle",transcriptLabel:"Lyrics (AI)",tracks:[{id:"mary-of-argyle",title:"Mary of Argyle",duration:185,sources:[{url:o(d.item,`${d.base}.mp3`),mimetype:"audio/mpeg"}],waveformUrl:o(d.item,`${d.base}.png`),transcriptUrl:u(d.item,`${d.base}.asr.vtt`)}]},{key:"film",name:"Film",albumTitle:"A Case of Spring Fever",mediaType:"video",thumbnailsFrom:"CaseofSp1940",tracks:[{id:"CaseofSp1940",title:"A Case of Spring Fever",duration:497,sources:v("CaseofSp1940","CaseofSp1940"),posterUrl:o("CaseofSp1940","CaseofSp1940.thumbs/CaseofSp1940_000030.jpg"),captions:T("CaseofSp1940","CaseofSp1940.asr.vtt"),transcriptUrl:u("CaseofSp1940","CaseofSp1940.asr.vtt")}]},{key:"videos",name:"Video playlist",albumTitle:"Hitchcock Trailers",mediaType:"video",thumbnailsFrom:"HitchcockTrailers",tracks:j.map(([e,t,a])=>({id:e,title:t,duration:a,sources:v("HitchcockTrailers",e),posterUrl:o("HitchcockTrailers",`HitchcockTrailers.thumbs/${e}_000001.jpg`),captions:T("HitchcockTrailers",`${e}.asr.srt`)}))},{key:"languages",name:"Captions in nine languages",albumTitle:"Sintel",mediaType:"video",thumbnailsFrom:"sintel_202409",tracks:[{id:"Sintel/Sintel",title:"Sintel",duration:888,sources:[{url:o("sintel_202409","Sintel/Sintel.ia.mp4"),mimetype:"video/mp4",width:1024,height:436}],posterUrl:o("sintel_202409","sintel_202409.thumbs/Sintel/Sintel_000245.jpg"),captions:V.map(([e,t])=>({url:u("sintel_202409",`Sintel/Sintel.${e}.srt`),label:t,lang:e}))}]},{key:"offline-video",name:"Offline video",albumTitle:"Bundled clips",mediaType:"video",tracks:[...["one","two"].map(e=>({id:e,title:`Test card ${e}`,duration:3,sources:[{url:b,mimetype:"video/webm"}]})),{id:"broken",title:"A broken file",sources:[{url:"data:video/webm;base64,AAAA",mimetype:"video/webm"}]}]},{key:"offline-end",name:"Offline end screen",albumTitle:"Bundled clips",mediaType:"video",tracks:["one","two"].map(e=>({id:e,title:`Test card ${e}`,duration:3,sources:[{url:b,mimetype:"video/webm"}]}))},{key:"offline",name:"Offline",albumTitle:"Bundled clips",tracks:[{id:"arrow",title:"Arrow",sources:[{url:$,mimetype:"audio/mpeg"},{url:F,mimetype:"audio/ogg"}],waveformUrl:w},{id:"spring",title:"Spring",sources:[{url:M,mimetype:"audio/mpeg"},{url:P,mimetype:"audio/ogg"}],waveformUrl:w},{id:"broken",title:"A broken file",sources:[{url:"data:audio/mpeg;base64,AAAA",mimetype:"audio/mpeg"}]}]}],g="album",K=[{id:"full",title:"[Full Album]"},...f.find(e=>e.key===g).tracks.map(({id:e,title:t,duration:a})=>({id:e,title:t,duration:a}))],z=[["DuckandC1951","Duck and Cover"],["Doctorin1946","Doctor in Industry (Part I)"],["Sleepfor1950","Sleep for Health"],["HealthYo1953","Health: Your Posture"],["JoanAvoi1947","Joan Avoids a Cold"],["EatforHe1954","Eat for Health"],["SpotNews1937","Spot News"],["FromtheG1954","From the Ground Up"],["HowtoGoP1954","How to Go Places"]];function Y(){const e=new URLSearchParams(location.search);return{item:f.find(a=>a.key===e.get("item"))??f.find(a=>a.key==="offline"),trackId:e.get("track")??void 0,seconds:Number(e.get("start"))||0}}const m=Y();function G(e,t){const a=new URL(location.href);return a.searchParams.set("item",e),a.searchParams.set("track",t),a.searchParams.delete("start"),a.href}var J=Object.defineProperty,X=Object.getOwnPropertyDescriptor,c=(e,t,a,s)=>{for(var r=s>1?void 0:s?X(t,a):t,i=e.length-1,p;i>=0;i--)(p=e[i])&&(r=(s?p(t,a,r):p(r))||r);return s&&r&&J(t,a,r),r};async function Z(e){const t=e.thumbnailsFrom,a=await fetch(`https://archive.org/metadata/${t}`),{files:s}=await a.json(),r=s.map(i=>i.name);return e.tracks.map(i=>({...i,thumbnails:E(t,r,i.id)}))}const q=[1140,780,380],Q=780,ee=5,te=[{label:"Back button seconds",propertyName:"backSeconds",defaultValue:10,inputType:"number"},{label:"Video controls hide delay (ms)",propertyName:"controlsHideDelay",defaultValue:2e3,inputType:"number"},{label:"Muted",propertyName:"muted",defaultValue:!1,inputType:"radio",radioOptions:[!0,!1]}],ae=[{label:"Pill color",cssVariable:"--ia-theme-av-player-pill-color",defaultValue:"#000000",inputType:"color"},{label:"Played color",cssVariable:"--ia-theme-av-player-played-color",defaultValue:"#aaaaaa",inputType:"color"},{label:"Buffered color",cssVariable:"--ia-theme-av-player-buffered-color",defaultValue:"#999999",inputType:"color"},{label:"Caption color",cssVariable:"--ia-theme-av-player-caption-color",defaultValue:"#ffffff",inputType:"color"},{label:"Caption background",cssVariable:"--ia-theme-av-player-caption-background",defaultValue:"#000000",inputType:"color"},{label:"Selected track color",cssVariable:"--ia-theme-av-player-selected-track-color",defaultValue:"#00a1dd",inputType:"color"}];let l=class extends x{constructor(){super(...arguments),this.item=m.item,this.width=Q,this.external=!1,this.previewed={},this.lookedUp=new Set,this.fakeAdapter=O(e=>this.lengthOf(e))}lengthOf(e){return this.item.tracks.find(t=>t.sources.some(a=>new URL(a.url,location.href).href===e))?.duration}toggleFakeDevice(){this.removeFakeDevice?(this.removeFakeDevice(),this.removeFakeDevice=void 0):this.removeFakeDevice=L()}disconnectedCallback(){super.disconnectedCallback(),this.removeFakeDevice&&this.toggleFakeDevice()}willUpdate(){this.loadThumbnails(this.item)}async loadThumbnails(e){if(!(!e.thumbnailsFrom||this.lookedUp.has(e.key))){this.lookedUp.add(e.key);try{const t=await Z(e);this.previewed={...this.previewed,[e.key]:t}}catch{}}}handleTrackChange(e){const t=e.target;t.shareUrl=G(this.item.key,e.detail.track.id)}get externalShown(){return this.external&&this.item.key===g}handleExternalSelect(e){this.picked=e.detail.track}get embedTemplate(){return n`<div slot="external" class="embed">
      <span>A stand-in for an embed</span>
      <strong>${this.picked?.title??"Nothing picked"}</strong>
    </div>`}jumpNearEnd(){const e=this.shadowRoot.querySelector("ia-av-player"),t=e.tracks[e.tracks.length-1];e.selectTrack(t.id),e.seekTo(Math.max((t.duration??0)-ee,0)),e.play()}get endScreenTemplate(){return n`<div slot="endscreen" class="related">
      ${z.map(([e,t])=>n`<a href="https://archive.org/details/${e}">
            <img
              src="https://archive.org/services/img/${e}"
              alt=""
              loading="lazy"
            />
            <span>${t}</span>
          </a>`)}
    </div>`}render(){const e=this.item===m.item;return n`
      <story-template
        elementTag="ia-av-player"
        elementClassName="IAAvPlayer"
        labs
        .propInputData=${{settings:te}}
        .styleInputData=${{settings:ae}}
        .defaultUsageProps=${'.tracks=${[{ id: "1", title: "Track", sources: [{ url: "/track.mp3", mimetype: "audio/mpeg" }] }]}'}
      >
        <div slot="demo" class="stage">
          <ia-av-player
            style="width: ${this.width}px"
            .initialTrackId=${e?m.trackId:void 0}
            .startTime=${e?m.seconds:0}
            .mediaType=${this.item.mediaType??"audio"}
            .tracks=${this.previewed[this.item.key]??this.item.tracks}
            .albumTitle=${this.item.albumTitle}
            .transcriptLabel=${this.item.transcriptLabel}
            .externalTracks=${this.externalShown?K:null}
            .externalTrackId=${this.picked?.id}
            .castAdapter=${this.removeFakeDevice?this.fakeAdapter:void 0}
            @trackchange=${this.handleTrackChange}
            @externaltrackselect=${this.handleExternalSelect}
          >
            ${this.embedTemplate} ${this.endScreenTemplate}
          </ia-av-player>
        </div>

        <div slot="demo" class="choices">
          <span>Item</span>
          ${f.map(t=>n`<button
                aria-pressed=${t===this.item}
                @click=${()=>this.item=t}
              >
                ${t.name}
              </button>`)}
          ${this.item.key===g?n`<button
                aria-pressed=${this.external}
                @click=${()=>this.external=!this.external}
              >
                External
              </button>`:y}
          ${this.item.mediaType==="video"?n`<button @click=${this.jumpNearEnd}>
                Jump near the end
              </button>`:y}
          <button
            aria-pressed=${!!this.removeFakeDevice}
            @click=${this.toggleFakeDevice}
          >
            Fake cast device
          </button>
          <span>Width</span>
          ${q.map(t=>n`<button
                aria-pressed=${t===this.width}
                @click=${()=>this.width=t}
              >
                ${t}px
              </button>`)}
        </div>

        <div slot="usage-notes">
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
    `}static get styles(){return _`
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
    `}};c([h()],l.prototype,"item",2);c([h()],l.prototype,"width",2);c([h()],l.prototype,"external",2);c([h()],l.prototype,"picked",2);c([h()],l.prototype,"previewed",2);c([h()],l.prototype,"removeFakeDevice",2);l=c([D("ia-av-player-story")],l);export{l as IAAvPlayerStory};
