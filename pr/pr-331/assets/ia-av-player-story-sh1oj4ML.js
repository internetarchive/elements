import{a as v,i as k,b as d,c as C,r as h,d as w}from"./index-B5n7Vby-.js";import{t as S}from"./ia-av-player-B3Px10nM.js";import"./story-template-DhHr6tEN.js";import{d as i}from"./download-url-CwtO5fl3.js";import{b as _,a as $,s as A}from"./spring-2aY3RUYJ.js";import"./localized-decorator-CzEHSxhO.js";import"./ia-status-indicator-BI-Y2Sa-.js";import"./mediatype-web-kKcz6T-f.js";import"./ia-waveform-progress-BExcLuyS.js";import"./quality-Dp7ya59W.js";import"./format-duration-ad6iqQX0.js";import"./ia-scrubber-bar-BaOnVfT5.js";import"./scrubber-previous-section-aRWmpORr.js";import"./query-all-DKZTUvwK.js";import"./when-CI7b_ccM.js";import"./if-defined-DaAG9VQN.js";import"./syntax-highlighter-CAOqoIVK.js";const M=/^((?:[a-z]+:\/\/[^/]*)?)\/[^/]+/i;function b(e,a,t){return i(e,a,t).replace(M,"$1/cors")}const D=""+new URL("test-card-uyHEOctY.webm",import.meta.url).href,T=(e,a,t)=>[{url:i(e,a),mimetype:"audio/mpeg"},{url:i(e,t),mimetype:"audio/ogg"}],u=(e,a)=>[["_512kb.mp4","video/mp4",320,240],[".mp4","video/mp4",640,480],[".ogv","video/ogg",400,304]].map(([t,r,o,s])=>({url:i(e,`${a}${t}`),mimetype:r,width:o,height:s})),g=(e,a)=>[{url:b(e,a),label:"English (AI)",lang:"en"}],I=[["en","English"],["de","Deutsch"],["es","Español"],["fr","Français"],["it","Italiano"],["nl","Nederlands"],["pl","Polski"],["pt","Português"],["ru","Русский"]],P=[["1935The39Steps","The 39 Steps",70],["1940ForeignCorrespondent","Foreign Correspondent",142],["1940Rebecca","Rebecca",141],["1942Saboteur","Saboteur",116],["1943ShadowOfADoubt","Shadow of a Doubt",83],["1945Spellbound","Spellbound",123],["1946Notorious","Notorious",123],["1948Rope","Rope",146],["1950StageFright","Stage Fright",165],["1953IConfess","I Confess",168],["1954DialM","Dial M For Murder",157],["1954RearWindow","Rear Window",163],["1955ToCatchAThief","To Catch a Thief",131],["1956ManWhoKnewTooMuch","The Man Who Knew Too Much",127],["1956WrongMan","The Wrong Man",147],["1958Vertigo","Vertigo",139],["1959NorthByNorthwest","North by Northwest",134],["1960Psycho","Psycho",390],["1963TheBirds","The Birds",312],["1964Marnie","Marnie",285],["1966TornCurtain","Torn Curtain",177],["1969Topaz","Topaz",183],["1972Frenzy","Frenzy",175],["1976FamilyPlot","Family Plot",74],["1984HitchcockReissues","Alfred Hitchcock Classic Reissues 1984",375]],R=[["01-02","1 Laying Plans - 2 Waging War",506],["03-04","3 Attack By Stratagem - 4 Tactical Dispositions",465],["05-06","5 Energy - 6 Weak Points and Strong",636],["07-08","7 Maneuvering - 8 Variation in Tactics",530],["09-10","9 The Army on the March - 10 Terrain",882],["11","11 The Nine Situations",776],["12-13","12 The Attack By Fire - 13 The Use of Spies",539]],x=[["01-03","Chapters 1-3",1132],["04-05","Chapters 4-5",865],["06","Chapter 6",777],["07","Chapter 7",638],["08","Chapter 8",819],["09","Chapter 9",701],["10-11","Chapters 10-11",1563],["12-13","Chapters 12-13",901],["14-15","Chapters 14-15",997],["16-17","Chapters 16-17",1831],["18-19","Chapters 18-19",2853],["20","Chapter 20",750],["21-22","Chapters 21-22",1643],["23-25","Chapters 23-25",2269],["26","Chapter 26",740],["27","Chapter 27",419],["28-29","Chapters 28-29",1590],["30","Chapter 30",402],["31","Chapter 31",526],["32-33","Chapters 32-33",1140],["34-35","Chapters 34-35",2158],["36-37","Chapters 36-37",1414],["38-39","Chapters 38-39",1030],["40-41","Chapters 40-41",1677],["42-43","Chapters 42-43",2624],["44-45","Chapters 44-45",1470],["46","Chapter 46",1191],["47-48","Chapters 47-48",2320],["49","Chapter 49",935],["50-51","Chapters 50-51",1379],["52-53f","Chapters 52-53",2287],["54","Chapter 54",632],["55","Chapter 55",956],["56-57","Chapters 56-57",1714],["58","Chapter 58",908],["59","Chapter 59",919],["60-61","Chapters 60-61",1035]],y=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="60" viewBox="0 0 800 60" preserveAspectRatio="none"><path fill-rule="evenodd" d="M0 0H800V60H0Z${Array.from({length:200},(e,a)=>{const t=4+Math.abs(Math.sin(a/3)*24+Math.sin(a/11)*24);return`M${a*4} ${30-t/2}h3v${t}h-3Z`}).join("")}"/></svg>`)}`,f=(e,a,t,r)=>({id:a,title:t,duration:r,sources:T(e,`${a}_64kb.mp3`,`${a}.ogg`),waveformUrl:i(e,`${a}.png`)}),m=[{key:"album",name:"Album",albumTitle:"The Art of War",tracks:R.map(([e,a,t])=>f("art_of_war_librivox",`art_of_war_${e}_sun_tzu`,a,t))},{key:"single",name:"Single track",albumTitle:"I Have a Dream",tracks:[{id:"MLKDream",title:"I Have a Dream",duration:987,sources:T("MLKDream","MLKDream.mp3","MLKDream.ogg"),waveformUrl:i("MLKDream","MLKDream.png")}]},{key:"formats",name:"Two formats",albumTitle:"Democracy Now! November 25, 1997",tracks:["mp3","ogg"].map(e=>({id:e,title:`Democracy Now! (${e.toUpperCase()} only)`,duration:3525,sources:[{url:i("dn1997-1125",`dn1997-1125.${e}`),mimetype:e==="mp3"?"audio/mpeg":"audio/ogg"}],waveformUrl:i("dn1997-1125","dn1997-1125.png")}))},{key:"long",name:"Long album",albumTitle:"Pride and Prejudice",tracks:x.map(([e,a,t])=>{const r=`prideandprejudice_${e}_austen`;return f("pride_and_prejudice_librivox",r,a,t)})},{key:"film",name:"Film",albumTitle:"A Case of Spring Fever",mediaType:"video",thumbnailsFrom:"CaseofSp1940",tracks:[{id:"CaseofSp1940",title:"A Case of Spring Fever",duration:497,sources:u("CaseofSp1940","CaseofSp1940"),posterUrl:i("CaseofSp1940","CaseofSp1940.thumbs/CaseofSp1940_000030.jpg"),captions:g("CaseofSp1940","CaseofSp1940.asr.vtt")}]},{key:"videos",name:"Video playlist",albumTitle:"Hitchcock Trailers",mediaType:"video",thumbnailsFrom:"HitchcockTrailers",tracks:P.map(([e,a,t])=>({id:e,title:a,duration:t,sources:u("HitchcockTrailers",e),posterUrl:i("HitchcockTrailers",`HitchcockTrailers.thumbs/${e}_000001.jpg`),captions:g("HitchcockTrailers",`${e}.asr.srt`)}))},{key:"languages",name:"Captions in nine languages",albumTitle:"Sintel",mediaType:"video",thumbnailsFrom:"sintel_202409",tracks:[{id:"Sintel/Sintel",title:"Sintel",duration:888,sources:[{url:i("sintel_202409","Sintel/Sintel.ia.mp4"),mimetype:"video/mp4",width:1024,height:436}],posterUrl:i("sintel_202409","sintel_202409.thumbs/Sintel/Sintel_000245.jpg"),captions:I.map(([e,a])=>({url:b("sintel_202409",`Sintel/Sintel.${e}.srt`),label:a,lang:e}))}]},{key:"offline-video",name:"Offline video",albumTitle:"Bundled clips",mediaType:"video",tracks:[...["one","two"].map(e=>({id:e,title:`Test card ${e}`,duration:3,sources:[{url:D,mimetype:"video/webm"}]})),{id:"broken",title:"A broken file",sources:[{url:"data:video/webm;base64,AAAA",mimetype:"video/webm"}]}]},{key:"offline",name:"Offline",albumTitle:"Bundled clips",tracks:[{id:"arrow",title:"Arrow",sources:[{url:v,mimetype:"audio/mpeg"},{url:_,mimetype:"audio/ogg"}],waveformUrl:y},{id:"spring",title:"Spring",sources:[{url:$,mimetype:"audio/mpeg"},{url:A,mimetype:"audio/ogg"}],waveformUrl:y},{id:"broken",title:"A broken file",sources:[{url:"data:audio/mpeg;base64,AAAA",mimetype:"audio/mpeg"}]}]}];function F(){const e=new URLSearchParams(location.search);return{item:m.find(t=>t.key===e.get("item"))??m.find(t=>t.key==="offline"),trackId:e.get("track")??void 0,seconds:Number(e.get("start"))||0}}const l=F();function U(e,a){const t=new URL(location.href);return t.searchParams.set("item",e),t.searchParams.set("track",a),t.searchParams.delete("start"),t.href}var V=Object.defineProperty,N=Object.getOwnPropertyDescriptor,p=(e,a,t,r)=>{for(var o=r>1?void 0:r?N(a,t):a,s=e.length-1,c;s>=0;s--)(c=e[s])&&(o=(r?c(a,t,o):c(o))||o);return r&&o&&V(a,t,o),o};async function H(e){const a=e.thumbnailsFrom,t=await fetch(`https://archive.org/metadata/${a}`),{files:r}=await t.json(),o=r.map(s=>s.name);return e.tracks.map(s=>({...s,thumbnails:S(a,o,s.id)}))}const O=[1140,780,380],L=780,W=[{label:"Back button seconds",propertyName:"backSeconds",defaultValue:10,inputType:"number"},{label:"Video controls hide delay (ms)",propertyName:"controlsHideDelay",defaultValue:2e3,inputType:"number"},{label:"Muted",propertyName:"muted",defaultValue:!1,inputType:"radio",radioOptions:[!0,!1]}],E=[{label:"Pill color",cssVariable:"--ia-theme-av-player-pill-color",defaultValue:"#000000",inputType:"color"},{label:"Played color",cssVariable:"--ia-theme-av-player-played-color",defaultValue:"#aaaaaa",inputType:"color"},{label:"Buffered color",cssVariable:"--ia-theme-av-player-buffered-color",defaultValue:"#999999",inputType:"color"},{label:"Caption color",cssVariable:"--ia-theme-av-player-caption-color",defaultValue:"#ffffff",inputType:"color"},{label:"Caption background",cssVariable:"--ia-theme-av-player-caption-background",defaultValue:"#000000",inputType:"color"},{label:"Selected track color",cssVariable:"--ia-theme-av-player-selected-track-color",defaultValue:"#00a1dd",inputType:"color"}];let n=class extends k{constructor(){super(...arguments),this.item=l.item,this.width=L,this.previewed={},this.lookedUp=new Set}willUpdate(){this.loadThumbnails(this.item)}async loadThumbnails(e){if(!(!e.thumbnailsFrom||this.lookedUp.has(e.key))){this.lookedUp.add(e.key);try{const a=await H(e);this.previewed={...this.previewed,[e.key]:a}}catch{}}}handleTrackChange(e){const a=e.target;a.shareUrl=U(this.item.key,e.detail.track.id)}render(){const e=this.item===l.item;return d`
      <story-template
        elementTag="ia-av-player"
        elementClassName="IAAvPlayer"
        labs
        .propInputData=${{settings:W}}
        .styleInputData=${{settings:E}}
        .defaultUsageProps=${'.tracks=${[{ id: "1", title: "Track", sources: [{ url: "/track.mp3", mimetype: "audio/mpeg" }] }]}'}
      >
        <div slot="demo" class="stage">
          <ia-av-player
            style="width: ${this.width}px"
            .initialTrackId=${e?l.trackId:void 0}
            .startTime=${e?l.seconds:0}
            .mediaType=${this.item.mediaType??"audio"}
            .tracks=${this.previewed[this.item.key]??this.item.tracks}
            .albumTitle=${this.item.albumTitle}
            @trackchange=${this.handleTrackChange}
          ></ia-av-player>
        </div>

        <div slot="demo" class="choices">
          <span>Item</span>
          ${m.map(a=>d`<button
                aria-pressed=${a===this.item}
                @click=${()=>this.item=a}
              >
                ${a.name}
              </button>`)}
          <span>Width</span>
          ${O.map(a=>d`<button
                aria-pressed=${a===this.width}
                @click=${()=>this.width=a}
              >
                ${a}px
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
            This page reads <code>?item=</code>, <code>track=</code> and
            <code>start=</code> from the address, so a copied link reopens the
            same place.
          </p>
        </div>
      </story-template>
    `}static get styles(){return C`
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
    `}};p([h()],n.prototype,"item",2);p([h()],n.prototype,"width",2);p([h()],n.prototype,"previewed",2);n=p([w("ia-av-player-story")],n);export{n as IAAvPlayerStory};
