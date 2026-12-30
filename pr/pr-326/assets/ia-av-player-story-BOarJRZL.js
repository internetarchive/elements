import{i as y,a as v,b as n,c as w,r as h,d as f}from"./index-CPVzByiM.js";import{d as o}from"./download-url-CwtO5fl3.js";import"./ia-av-player-CFntgyXN.js";import"./story-template-CaGFPPHm.js";import{b,a as $,s as T}from"./spring-2aY3RUYJ.js";import"./localized-decorator-CH0x_lBp.js";import"./playback-speed-DEMaylN7.js";import"./format-duration-ad6iqQX0.js";import"./ia-status-indicator-OB_EXxL2.js";import"./mediatype-web-DILXnxPf.js";import"./ia-scrubber-bar-boPb9Seg.js";import"./scrubber-previous-section-ucJMGmTc.js";import"./ia-waveform-progress-DP9GRk1R.js";import"./query-all-B3lgPEs4.js";import"./when-CI7b_ccM.js";import"./if-defined-CjWsntoZ.js";import"./syntax-highlighter-BrhymkWZ.js";var x=Object.defineProperty,k=Object.getOwnPropertyDescriptor,d=(e,a,t,i)=>{for(var r=i>1?void 0:i?k(a,t):a,l=e.length-1,p;l>=0;l--)(p=e[l])&&(r=(i?p(a,t,r):p(r))||r);return i&&r&&x(a,t,r),r};const u=(e,a,t)=>[{url:o(e,a),mimetype:"audio/mpeg"},{url:o(e,t),mimetype:"audio/ogg"}],A=[["01-02","1 Laying Plans - 2 Waging War",506],["03-04","3 Attack By Stratagem - 4 Tactical Dispositions",465],["05-06","5 Energy - 6 Weak Points and Strong",636],["07-08","7 Maneuvering - 8 Variation in Tactics",530],["09-10","9 The Army on the March - 10 Terrain",882],["11","11 The Nine Situations",776],["12-13","12 The Attack By Fire - 13 The Use of Spies",539]],c=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="60" viewBox="0 0 800 60" preserveAspectRatio="none"><path fill-rule="evenodd" d="M0 0H800V60H0Z${Array.from({length:200},(e,a)=>{const t=4+Math.abs(Math.sin(a/3)*24+Math.sin(a/11)*24);return`M${a*4} ${30-t/2}h3v${t}h-3Z`}).join("")}"/></svg>`)}`,m=[{name:"Album",albumTitle:"The Art of War",tracks:A.map(([e,a,t])=>{const i=`art_of_war_${e}_sun_tzu`,r="art_of_war_librivox";return{id:i,title:a,duration:t,sources:u(r,`${i}_64kb.mp3`,`${i}.ogg`),waveformUrl:o(r,`${i}.png`)}})},{name:"Single track",albumTitle:"I Have a Dream",tracks:[{id:"MLKDream",title:"I Have a Dream",duration:987,sources:u("MLKDream","MLKDream.mp3","MLKDream.ogg"),waveformUrl:o("MLKDream","MLKDream.png")}]},{name:"Two formats",albumTitle:"Democracy Now! November 25, 1997",tracks:["mp3","ogg"].map(e=>({id:e,title:`Democracy Now! (${e.toUpperCase()} only)`,duration:3525,sources:[{url:o("dn1997-1125",`dn1997-1125.${e}`),mimetype:e==="mp3"?"audio/mpeg":"audio/ogg"}],waveformUrl:o("dn1997-1125","dn1997-1125.png")}))},{name:"Offline",albumTitle:"Bundled clips",tracks:[{id:"arrow",title:"Arrow",sources:[{url:v,mimetype:"audio/mpeg"},{url:b,mimetype:"audio/ogg"}],waveformUrl:c},{id:"spring",title:"Spring",sources:[{url:$,mimetype:"audio/mpeg"},{url:T,mimetype:"audio/ogg"}],waveformUrl:c},{id:"broken",title:"A broken file",sources:[{url:"data:audio/mpeg;base64,AAAA",mimetype:"audio/mpeg"}]}]}],g=[780,380],M=[{label:"Back button seconds",propertyName:"backSeconds",defaultValue:10,inputType:"number"},{label:"Muted",propertyName:"muted",defaultValue:!1,inputType:"radio",radioOptions:[!0,!1]}],_=[{label:"Pill color",cssVariable:"--ia-theme-av-player-pill-color",defaultValue:"#000000",inputType:"color"},{label:"Played color",cssVariable:"--ia-theme-av-player-played-color",defaultValue:"#aaaaaa",inputType:"color"},{label:"Selected track color",cssVariable:"--ia-theme-av-player-selected-track-color",defaultValue:"#00a1dd",inputType:"color"}];let s=class extends y{constructor(){super(...arguments),this.item=m[m.length-1],this.width=g[0]}render(){return n`
      <story-template
        elementTag="ia-av-player"
        elementClassName="IAAvPlayer"
        labs
        .propInputData=${{settings:M}}
        .styleInputData=${{settings:_}}
        .defaultUsageProps=${'.tracks=${[{ id: "1", title: "Track", sources: [{ url: "/track.mp3", mimetype: "audio/mpeg" }] }]}'}
      >
        <div slot="demo" class="stage">
          <ia-av-player
            style="width: ${this.width}px"
            .tracks=${this.item.tracks}
            .albumTitle=${this.item.albumTitle}
          ></ia-av-player>
        </div>

        <div slot="demo" class="choices">
          <span>Item</span>
          ${m.map(e=>n`<button
                aria-pressed=${e===this.item}
                @click=${()=>this.item=e}
              >
                ${e.name}
              </button>`)}
          <span>Width</span>
          ${g.map(e=>n`<button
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
            and 0 to 9 jump through the track.
          </p>
        </div>
      </story-template>
    `}static get styles(){return w`
      .stage {
        max-width: 100%;
        min-height: 430px;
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
    `}};d([h()],s.prototype,"item",2);d([h()],s.prototype,"width",2);s=d([f("ia-av-player-story")],s);export{s as IAAvPlayerStory};
