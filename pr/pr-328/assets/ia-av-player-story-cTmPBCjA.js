import{a as v,i as b,b as m,c as k,r as y,d as w}from"./index-UcTN4LwJ.js";import"./ia-av-player-DcfWPIKD.js";import"./story-template-FM_Gwrk1.js";import{d as i}from"./download-url-CwtO5fl3.js";import{b as C,a as T,s as $}from"./spring-2aY3RUYJ.js";import"./localized-decorator-CwWuciYv.js";import"./arrow-right-ClTI2auq.js";import"./format-duration-ad6iqQX0.js";import"./ia-status-indicator-DDwpo9vP.js";import"./mediatype-web-omKW1Iqt.js";import"./ia-scrubber-bar-0ePll-bV.js";import"./scrubber-previous-section-B5Y5WahH.js";import"./ia-waveform-progress-CQfaHpMg.js";import"./query-all-hugnJOgX.js";import"./when-CI7b_ccM.js";import"./if-defined-Cg1FVSDV.js";import"./syntax-highlighter-CAMZfdcQ.js";const f=(a,e,t)=>[{url:i(a,e),mimetype:"audio/mpeg"},{url:i(a,t),mimetype:"audio/ogg"}],_=[["01-02","1 Laying Plans - 2 Waging War",506],["03-04","3 Attack By Stratagem - 4 Tactical Dispositions",465],["05-06","5 Energy - 6 Weak Points and Strong",636],["07-08","7 Maneuvering - 8 Variation in Tactics",530],["09-10","9 The Army on the March - 10 Terrain",882],["11","11 The Nine Situations",776],["12-13","12 The Attack By Fire - 13 The Use of Spies",539]],x=[["01-03","Chapters 1-3",1132],["04-05","Chapters 4-5",865],["06","Chapter 6",777],["07","Chapter 7",638],["08","Chapter 8",819],["09","Chapter 9",701],["10-11","Chapters 10-11",1563],["12-13","Chapters 12-13",901],["14-15","Chapters 14-15",997],["16-17","Chapters 16-17",1831],["18-19","Chapters 18-19",2853],["20","Chapter 20",750],["21-22","Chapters 21-22",1643],["23-25","Chapters 23-25",2269],["26","Chapter 26",740],["27","Chapter 27",419],["28-29","Chapters 28-29",1590],["30","Chapter 30",402],["31","Chapter 31",526],["32-33","Chapters 32-33",1140],["34-35","Chapters 34-35",2158],["36-37","Chapters 36-37",1414],["38-39","Chapters 38-39",1030],["40-41","Chapters 40-41",1677],["42-43","Chapters 42-43",2624],["44-45","Chapters 44-45",1470],["46","Chapter 46",1191],["47-48","Chapters 47-48",2320],["49","Chapter 49",935],["50-51","Chapters 50-51",1379],["52-53f","Chapters 52-53",2287],["54","Chapter 54",632],["55","Chapter 55",956],["56-57","Chapters 56-57",1714],["58","Chapter 58",908],["59","Chapter 59",919],["60-61","Chapters 60-61",1035]],h=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="60" viewBox="0 0 800 60" preserveAspectRatio="none"><path fill-rule="evenodd" d="M0 0H800V60H0Z${Array.from({length:200},(a,e)=>{const t=4+Math.abs(Math.sin(e/3)*24+Math.sin(e/11)*24);return`M${e*4} ${30-t/2}h3v${t}h-3Z`}).join("")}"/></svg>`)}`,u=(a,e,t,r)=>({id:e,title:t,duration:r,sources:f(a,`${e}_64kb.mp3`,`${e}.ogg`),waveformUrl:i(a,`${e}.png`)}),c=[{key:"album",name:"Album",albumTitle:"The Art of War",tracks:_.map(([a,e,t])=>u("art_of_war_librivox",`art_of_war_${a}_sun_tzu`,e,t))},{key:"single",name:"Single track",albumTitle:"I Have a Dream",tracks:[{id:"MLKDream",title:"I Have a Dream",duration:987,sources:f("MLKDream","MLKDream.mp3","MLKDream.ogg"),waveformUrl:i("MLKDream","MLKDream.png")}]},{key:"formats",name:"Two formats",albumTitle:"Democracy Now! November 25, 1997",tracks:["mp3","ogg"].map(a=>({id:a,title:`Democracy Now! (${a.toUpperCase()} only)`,duration:3525,sources:[{url:i("dn1997-1125",`dn1997-1125.${a}`),mimetype:a==="mp3"?"audio/mpeg":"audio/ogg"}],waveformUrl:i("dn1997-1125","dn1997-1125.png")}))},{key:"long",name:"Long album",albumTitle:"Pride and Prejudice",tracks:x.map(([a,e,t])=>{const r=`prideandprejudice_${a}_austen`;return u("pride_and_prejudice_librivox",r,e,t)})},{key:"offline",name:"Offline",albumTitle:"Bundled clips",tracks:[{id:"arrow",title:"Arrow",sources:[{url:v,mimetype:"audio/mpeg"},{url:C,mimetype:"audio/ogg"}],waveformUrl:h},{id:"spring",title:"Spring",sources:[{url:T,mimetype:"audio/mpeg"},{url:$,mimetype:"audio/ogg"}],waveformUrl:h},{id:"broken",title:"A broken file",sources:[{url:"data:audio/mpeg;base64,AAAA",mimetype:"audio/mpeg"}]}]}];function A(){const a=new URLSearchParams(location.search);return{item:c.find(t=>t.key===a.get("item"))??c.find(t=>t.key==="offline"),trackId:a.get("track")??void 0,seconds:Number(a.get("start"))||0}}const o=A();function D(a,e){const t=new URL(location.href);return t.searchParams.set("item",a),t.searchParams.set("track",e),t.searchParams.delete("start"),t.href}var P=Object.defineProperty,S=Object.getOwnPropertyDescriptor,d=(a,e,t,r)=>{for(var s=r>1?void 0:r?S(e,t):e,l=a.length-1,n;l>=0;l--)(n=a[l])&&(s=(r?n(e,t,s):n(s))||s);return r&&s&&P(e,t,s),s};const g=[780,380],M=[{label:"Back button seconds",propertyName:"backSeconds",defaultValue:10,inputType:"number"},{label:"Muted",propertyName:"muted",defaultValue:!1,inputType:"radio",radioOptions:[!0,!1]}],I=[{label:"Pill color",cssVariable:"--ia-theme-av-player-pill-color",defaultValue:"#000000",inputType:"color"},{label:"Played color",cssVariable:"--ia-theme-av-player-played-color",defaultValue:"#aaaaaa",inputType:"color"},{label:"Buffered color",cssVariable:"--ia-theme-av-player-buffered-color",defaultValue:"#999999",inputType:"color"},{label:"Selected track color",cssVariable:"--ia-theme-av-player-selected-track-color",defaultValue:"#00a1dd",inputType:"color"}];let p=class extends b{constructor(){super(...arguments),this.item=o.item,this.width=g[0]}handleTrackChange(a){const e=a.target;e.shareUrl=D(this.item.key,a.detail.track.id)}render(){const a=this.item===o.item;return m`
      <story-template
        elementTag="ia-av-player"
        elementClassName="IAAvPlayer"
        labs
        .propInputData=${{settings:M}}
        .styleInputData=${{settings:I}}
        .defaultUsageProps=${'.tracks=${[{ id: "1", title: "Track", sources: [{ url: "/track.mp3", mimetype: "audio/mpeg" }] }]}'}
      >
        <div slot="demo" class="stage">
          <ia-av-player
            style="width: ${this.width}px"
            .initialTrackId=${a?o.trackId:void 0}
            .startTime=${a?o.seconds:0}
            .tracks=${this.item.tracks}
            .albumTitle=${this.item.albumTitle}
            @trackchange=${this.handleTrackChange}
          ></ia-av-player>
        </div>

        <div slot="demo" class="choices">
          <span>Item</span>
          ${c.map(e=>m`<button
                aria-pressed=${e===this.item}
                @click=${()=>this.item=e}
              >
                ${e.name}
              </button>`)}
          <span>Width</span>
          ${g.map(e=>m`<button
                aria-pressed=${e===this.width}
                @click=${()=>this.width=e}
              >
                ${e}px
              </button>`)}
        </div>

        <div slot="usage-notes">
          <p>
            An audio player with a playlist. Nothing is downloaded until Play is
            pressed, apart from waveform images. Give each track its sources
            best first. The player takes the first one the browser says it can
            play, and moves to the next if it fails.
          </p>
          <p>
            Keys, while the controls have focus: Space or Enter plays and
            pauses, Left and Right seek, Up and Down change the volume, M mutes,
            and 0 to 9 jump through the track. Right-click the controls to copy
            a link or list the keys.
          </p>
          <p>
            This page reads <code>?item=</code>, <code>track=</code> and
            <code>start=</code> from the address, so a copied link reopens the
            same place.
          </p>
        </div>
      </story-template>
    `}static get styles(){return k`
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
    `}};d([y()],p.prototype,"item",2);d([y()],p.prototype,"width",2);p=d([w("ia-av-player-story")],p);export{p as IAAvPlayerStory};
