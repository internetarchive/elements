import{a as k,i as w,b as n,A as C,c as S,r as h,d as $}from"./index-DAg5KRs6.js";import{t as _}from"./ia-av-player-gQBsUtrn.js";import"./story-template-cIulbu0K.js";import{d as o}from"./download-url-CwtO5fl3.js";import{b as A,a as D,s as x}from"./spring-2aY3RUYJ.js";import"./localized-decorator-BJmJJXEn.js";import"./ia-status-indicator-D4IuzbBz.js";import"./mediatype-web-B5PJMckW.js";import"./ia-waveform-progress-C72_hrH9.js";import"./thumbnails-C_FD6VHu.js";import"./format-duration-ad6iqQX0.js";import"./ia-scrubber-bar-B6U1ipxk.js";import"./scrubber-previous-section-CGtTbEOQ.js";import"./query-all-DBADnkXJ.js";import"./when-CI7b_ccM.js";import"./if-defined-BC9WOqJ-.js";import"./syntax-highlighter-CPZxrhOk.js";const P=/^((?:[a-z]+:\/\/[^/]*)?)\/[^/]+/i;function b(e,t,a){return o(e,t,a).replace(P,"$1/cors")}const u=""+new URL("test-card-uyHEOctY.webm",import.meta.url).href,T=(e,t,a)=>[{url:o(e,t),mimetype:"audio/mpeg"},{url:o(e,a),mimetype:"audio/ogg"}],g=(e,t)=>[["_512kb.mp4","video/mp4",320,240],[".mp4","video/mp4",640,480],[".ogv","video/ogg",400,304]].map(([a,r,i,s])=>({url:o(e,`${t}${a}`),mimetype:r,width:i,height:s})),y=(e,t)=>[{url:b(e,t),label:"English (AI)",lang:"en"}],I=[["en","English"],["de","Deutsch"],["es","Español"],["fr","Français"],["it","Italiano"],["nl","Nederlands"],["pl","Polski"],["pt","Português"],["ru","Русский"]],M=[["1935The39Steps","The 39 Steps",70],["1940ForeignCorrespondent","Foreign Correspondent",142],["1940Rebecca","Rebecca",141],["1942Saboteur","Saboteur",116],["1943ShadowOfADoubt","Shadow of a Doubt",83],["1945Spellbound","Spellbound",123],["1946Notorious","Notorious",123],["1948Rope","Rope",146],["1950StageFright","Stage Fright",165],["1953IConfess","I Confess",168],["1954DialM","Dial M For Murder",157],["1954RearWindow","Rear Window",163],["1955ToCatchAThief","To Catch a Thief",131],["1956ManWhoKnewTooMuch","The Man Who Knew Too Much",127],["1956WrongMan","The Wrong Man",147],["1958Vertigo","Vertigo",139],["1959NorthByNorthwest","North by Northwest",134],["1960Psycho","Psycho",390],["1963TheBirds","The Birds",312],["1964Marnie","Marnie",285],["1966TornCurtain","Torn Curtain",177],["1969Topaz","Topaz",183],["1972Frenzy","Frenzy",175],["1976FamilyPlot","Family Plot",74],["1984HitchcockReissues","Alfred Hitchcock Classic Reissues 1984",375]],R=[["01-02","1 Laying Plans - 2 Waging War",506],["03-04","3 Attack By Stratagem - 4 Tactical Dispositions",465],["05-06","5 Energy - 6 Weak Points and Strong",636],["07-08","7 Maneuvering - 8 Variation in Tactics",530],["09-10","9 The Army on the March - 10 Terrain",882],["11","11 The Nine Situations",776],["12-13","12 The Attack By Fire - 13 The Use of Spies",539]],F=[["01-03","Chapters 1-3",1132],["04-05","Chapters 4-5",865],["06","Chapter 6",777],["07","Chapter 7",638],["08","Chapter 8",819],["09","Chapter 9",701],["10-11","Chapters 10-11",1563],["12-13","Chapters 12-13",901],["14-15","Chapters 14-15",997],["16-17","Chapters 16-17",1831],["18-19","Chapters 18-19",2853],["20","Chapter 20",750],["21-22","Chapters 21-22",1643],["23-25","Chapters 23-25",2269],["26","Chapter 26",740],["27","Chapter 27",419],["28-29","Chapters 28-29",1590],["30","Chapter 30",402],["31","Chapter 31",526],["32-33","Chapters 32-33",1140],["34-35","Chapters 34-35",2158],["36-37","Chapters 36-37",1414],["38-39","Chapters 38-39",1030],["40-41","Chapters 40-41",1677],["42-43","Chapters 42-43",2624],["44-45","Chapters 44-45",1470],["46","Chapter 46",1191],["47-48","Chapters 47-48",2320],["49","Chapter 49",935],["50-51","Chapters 50-51",1379],["52-53f","Chapters 52-53",2287],["54","Chapter 54",632],["55","Chapter 55",956],["56-57","Chapters 56-57",1714],["58","Chapter 58",908],["59","Chapter 59",919],["60-61","Chapters 60-61",1035]],f=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="60" viewBox="0 0 800 60" preserveAspectRatio="none"><path fill-rule="evenodd" d="M0 0H800V60H0Z${Array.from({length:200},(e,t)=>{const a=4+Math.abs(Math.sin(t/3)*24+Math.sin(t/11)*24);return`M${t*4} ${30-a/2}h3v${a}h-3Z`}).join("")}"/></svg>`)}`,v=(e,t,a,r)=>({id:t,title:a,duration:r,sources:T(e,`${t}_64kb.mp3`,`${t}.ogg`),waveformUrl:o(e,`${t}.png`)}),m=[{key:"album",name:"Album",albumTitle:"The Art of War",tracks:R.map(([e,t,a])=>v("art_of_war_librivox",`art_of_war_${e}_sun_tzu`,t,a))},{key:"single",name:"Single track",albumTitle:"I Have a Dream",tracks:[{id:"MLKDream",title:"I Have a Dream",duration:987,sources:T("MLKDream","MLKDream.mp3","MLKDream.ogg"),waveformUrl:o("MLKDream","MLKDream.png")}]},{key:"formats",name:"Two formats",albumTitle:"Democracy Now! November 25, 1997",tracks:["mp3","ogg"].map(e=>({id:e,title:`Democracy Now! (${e.toUpperCase()} only)`,duration:3525,sources:[{url:o("dn1997-1125",`dn1997-1125.${e}`),mimetype:e==="mp3"?"audio/mpeg":"audio/ogg"}],waveformUrl:o("dn1997-1125","dn1997-1125.png")}))},{key:"long",name:"Long album",albumTitle:"Pride and Prejudice",tracks:F.map(([e,t,a])=>{const r=`prideandprejudice_${e}_austen`;return v("pride_and_prejudice_librivox",r,t,a)})},{key:"film",name:"Film",albumTitle:"A Case of Spring Fever",mediaType:"video",thumbnailsFrom:"CaseofSp1940",tracks:[{id:"CaseofSp1940",title:"A Case of Spring Fever",duration:497,sources:g("CaseofSp1940","CaseofSp1940"),posterUrl:o("CaseofSp1940","CaseofSp1940.thumbs/CaseofSp1940_000030.jpg"),captions:y("CaseofSp1940","CaseofSp1940.asr.vtt")}]},{key:"videos",name:"Video playlist",albumTitle:"Hitchcock Trailers",mediaType:"video",thumbnailsFrom:"HitchcockTrailers",tracks:M.map(([e,t,a])=>({id:e,title:t,duration:a,sources:g("HitchcockTrailers",e),posterUrl:o("HitchcockTrailers",`HitchcockTrailers.thumbs/${e}_000001.jpg`),captions:y("HitchcockTrailers",`${e}.asr.srt`)}))},{key:"languages",name:"Captions in nine languages",albumTitle:"Sintel",mediaType:"video",thumbnailsFrom:"sintel_202409",tracks:[{id:"Sintel/Sintel",title:"Sintel",duration:888,sources:[{url:o("sintel_202409","Sintel/Sintel.ia.mp4"),mimetype:"video/mp4",width:1024,height:436}],posterUrl:o("sintel_202409","sintel_202409.thumbs/Sintel/Sintel_000245.jpg"),captions:I.map(([e,t])=>({url:b("sintel_202409",`Sintel/Sintel.${e}.srt`),label:t,lang:e}))}]},{key:"offline-video",name:"Offline video",albumTitle:"Bundled clips",mediaType:"video",tracks:[...["one","two"].map(e=>({id:e,title:`Test card ${e}`,duration:3,sources:[{url:u,mimetype:"video/webm"}]})),{id:"broken",title:"A broken file",sources:[{url:"data:video/webm;base64,AAAA",mimetype:"video/webm"}]}]},{key:"offline-end",name:"Offline end screen",albumTitle:"Bundled clips",mediaType:"video",tracks:["one","two"].map(e=>({id:e,title:`Test card ${e}`,duration:3,sources:[{url:u,mimetype:"video/webm"}]}))},{key:"offline",name:"Offline",albumTitle:"Bundled clips",tracks:[{id:"arrow",title:"Arrow",sources:[{url:k,mimetype:"audio/mpeg"},{url:A,mimetype:"audio/ogg"}],waveformUrl:f},{id:"spring",title:"Spring",sources:[{url:D,mimetype:"audio/mpeg"},{url:x,mimetype:"audio/ogg"}],waveformUrl:f},{id:"broken",title:"A broken file",sources:[{url:"data:audio/mpeg;base64,AAAA",mimetype:"audio/mpeg"}]}]}],N=[["DuckandC1951","Duck and Cover"],["Doctorin1946","Doctor in Industry (Part I)"],["Sleepfor1950","Sleep for Health"],["HealthYo1953","Health: Your Posture"],["JoanAvoi1947","Joan Avoids a Cold"],["EatforHe1954","Eat for Health"],["SpotNews1937","Spot News"],["FromtheG1954","From the Ground Up"],["HowtoGoP1954","How to Go Places"]];function H(){const e=new URLSearchParams(location.search);return{item:m.find(a=>a.key===e.get("item"))??m.find(a=>a.key==="offline"),trackId:e.get("track")??void 0,seconds:Number(e.get("start"))||0}}const p=H();function U(e,t){const a=new URL(location.href);return a.searchParams.set("item",e),a.searchParams.set("track",t),a.searchParams.delete("start"),a.href}var E=Object.defineProperty,V=Object.getOwnPropertyDescriptor,c=(e,t,a,r)=>{for(var i=r>1?void 0:r?V(t,a):t,s=e.length-1,d;s>=0;s--)(d=e[s])&&(i=(r?d(t,a,i):d(i))||i);return r&&i&&E(t,a,i),i};async function O(e){const t=e.thumbnailsFrom,a=await fetch(`https://archive.org/metadata/${t}`),{files:r}=await a.json(),i=r.map(s=>s.name);return e.tracks.map(s=>({...s,thumbnails:_(t,i,s.id)}))}const L=[1140,780,380],W=780,j=5,B=[{label:"Back button seconds",propertyName:"backSeconds",defaultValue:10,inputType:"number"},{label:"Video controls hide delay (ms)",propertyName:"controlsHideDelay",defaultValue:2e3,inputType:"number"},{label:"Muted",propertyName:"muted",defaultValue:!1,inputType:"radio",radioOptions:[!0,!1]}],K=[{label:"Pill color",cssVariable:"--ia-theme-av-player-pill-color",defaultValue:"#000000",inputType:"color"},{label:"Played color",cssVariable:"--ia-theme-av-player-played-color",defaultValue:"#aaaaaa",inputType:"color"},{label:"Buffered color",cssVariable:"--ia-theme-av-player-buffered-color",defaultValue:"#999999",inputType:"color"},{label:"Caption color",cssVariable:"--ia-theme-av-player-caption-color",defaultValue:"#ffffff",inputType:"color"},{label:"Caption background",cssVariable:"--ia-theme-av-player-caption-background",defaultValue:"#000000",inputType:"color"},{label:"Selected track color",cssVariable:"--ia-theme-av-player-selected-track-color",defaultValue:"#00a1dd",inputType:"color"}];let l=class extends w{constructor(){super(...arguments),this.item=p.item,this.width=W,this.previewed={},this.lookedUp=new Set}willUpdate(){this.loadThumbnails(this.item)}async loadThumbnails(e){if(!(!e.thumbnailsFrom||this.lookedUp.has(e.key))){this.lookedUp.add(e.key);try{const t=await O(e);this.previewed={...this.previewed,[e.key]:t}}catch{}}}handleTrackChange(e){const t=e.target;t.shareUrl=U(this.item.key,e.detail.track.id)}jumpNearEnd(){const e=this.shadowRoot.querySelector("ia-av-player"),t=e.tracks[e.tracks.length-1];e.selectTrack(t.id),e.seekTo(Math.max((t.duration??0)-j,0)),e.play()}get endScreenTemplate(){return n`<div slot="endscreen" class="related">
      ${N.map(([e,t])=>n`<a href="https://archive.org/details/${e}">
            <img
              src="https://archive.org/services/img/${e}"
              alt=""
              loading="lazy"
            />
            <span>${t}</span>
          </a>`)}
    </div>`}render(){const e=this.item===p.item;return n`
      <story-template
        elementTag="ia-av-player"
        elementClassName="IAAvPlayer"
        labs
        .propInputData=${{settings:B}}
        .styleInputData=${{settings:K}}
        .defaultUsageProps=${'.tracks=${[{ id: "1", title: "Track", sources: [{ url: "/track.mp3", mimetype: "audio/mpeg" }] }]}'}
      >
        <div slot="demo" class="stage">
          <ia-av-player
            style="width: ${this.width}px"
            .initialTrackId=${e?p.trackId:void 0}
            .startTime=${e?p.seconds:0}
            .mediaType=${this.item.mediaType??"audio"}
            .tracks=${this.previewed[this.item.key]??this.item.tracks}
            .albumTitle=${this.item.albumTitle}
            @trackchange=${this.handleTrackChange}
          >
            ${this.endScreenTemplate}
          </ia-av-player>
        </div>

        <div slot="demo" class="choices">
          <span>Item</span>
          ${m.map(t=>n`<button
                aria-pressed=${t===this.item}
                @click=${()=>this.item=t}
              >
                ${t.name}
              </button>`)}
          ${this.item.mediaType==="video"?n`<button @click=${this.jumpNearEnd}>
                Jump near the end
              </button>`:C}
          <span>Width</span>
          ${L.map(t=>n`<button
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
            A video's <code>endscreen</code> slot shows once its playlist has
            ended, or from its button, which pauses. The tiles here are the
            page's own.
          </p>
          <p>
            This page reads <code>?item=</code>, <code>track=</code> and
            <code>start=</code> from the address, so a copied link reopens the
            same place.
          </p>
        </div>
      </story-template>
    `}static get styles(){return S`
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
    `}};c([h()],l.prototype,"item",2);c([h()],l.prototype,"width",2);c([h()],l.prototype,"previewed",2);l=c([$("ia-av-player-story")],l);export{l as IAAvPlayerStory};
