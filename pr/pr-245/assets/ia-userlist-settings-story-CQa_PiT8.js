import{i as p,b as r,a as h,r as d,e as m,c as u}from"./index-Cwi3oPTl.js";import{ModalConfig as g}from"./modal-config-DyO6rHpm.js";import{U as f,S as v}from"./sample-lists-backend-t-3ueGxM.js";import"./ia-userlist-settings-bWm1T86v.js";import"./modal-manager-1BArrNtL.js";import"./story-template-IH86I_N6.js";import"./site-CvOA4jER.js";import"./search-type-CZG-0Jk4.js";import"./localized-decorator-CTaL5pCW.js";import"./ia-button--aCNLxnh.js";import"./if-defined-BRHaczlw.js";import"./ia-status-indicator-K8RL2QSd.js";import"./mediatype-web-Cx6uzwSh.js";import"./ia-modal-manager-template-CgCWg0KD.js";import"./when-CI7b_ccM.js";import"./syntax-highlighter-tlM95Cig.js";import"./query-all-CqjPkUu5.js";var b=Object.defineProperty,S=Object.getOwnPropertyDescriptor,l=(e,s,t,o)=>{for(var i=o>1?void 0:o?S(s,t):s,n=e.length-1,c;n>=0;n--)(c=e[n])&&(i=(o?c(s,t,i):c(i))||i);return o&&i&&b(s,t,i),i};const L=[{label:"Form width",cssVariable:"--ia-userlist-settings-width",defaultValue:"400px",inputType:"text"},{label:"Input border color",cssVariable:"--ia-color-action-secondary-border",defaultValue:"#999999",inputType:"color"},{label:"Error message color",cssVariable:"--ia-color-status-danger",defaultValue:"#e51c23",inputType:"color"},{label:"Save button fill",cssVariable:"--ia-color-action-primary-fill",defaultValue:"#194880",inputType:"color"},{label:"Save button text color",cssVariable:"--ia-color-action-primary-text",defaultValue:"#ffffff",inputType:"color"},{label:"Cancel button fill",cssVariable:"--ia-color-action-secondary-fill",defaultValue:"#333333",inputType:"color"},{label:"Cancel button text color",cssVariable:"--ia-color-action-secondary-text",defaultValue:"#ffffff",inputType:"color"}],y=6;class x{constructor(){this.failSaves=!1,this.backend=new v}async fetchApiResponse(s,t){return await new Promise(o=>setTimeout(o,500)),this.failSaves&&t?.method&&t.method!=="GET"?{success:!1,error:"Bad Request",value:"You have exceeded the maximum number of lists."}:this.backend.fetchApiResponse(s,t)}}let a=class extends p{constructor(){super(...arguments),this.existingList={id:"1",list_name:"Favorite books",description:"Books worth reading twice",is_private:!1},this.editing=!1,this.failSaves=!1,this.log=[],this.backend=new x,this.service=new f({fetchHandler:this.backend,searchService:{},userService:{}}),this.openModal=()=>{const e=new g({title:r`List settings`,headerColor:"#194880",showCloseButton:!0,showHeaderLogo:!1,closeOnBackdropClick:!0}),s=r`
      <ia-userlist-settings
        .userList=${this.editing?this.existingList:void 0}
        .userListsService=${this.service}
        @listModalClosed=${()=>{this.record("listModalClosed"),this.modalManager.closeModal()}}
        @userListSaving=${()=>this.record("userListSaving")}
        @userListSaved=${t=>{this.listSaved(t),this.modalManager.closeModal()}}
        @userListError=${t=>this.record(`userListError ${t.detail.error}`)}
      ></ia-userlist-settings>
    `;this.modalManager.showModal({config:e,customModalContent:s})},this.listSaved=e=>{if(this.record(`userListSaved ${JSON.stringify(e.detail)}`),this.editing){const{id:s,list_name:t,description:o,is_private:i}=e.detail;this.existingList={id:String(s),list_name:t,description:o,is_private:i}}}}render(){return r`
      <story-template
        elementTag="ia-userlist-settings"
        elementClassName="IAUserListSettings"
        .styleInputData=${{settings:L}}
        .customExampleUsage=${this.exampleUsage}
      >
        <div slot="demo">
          <modal-manager></modal-manager>
          <ia-userlist-settings
            .userList=${this.editing?this.existingList:void 0}
            .userListsService=${this.service}
            @listModalClosed=${()=>this.record("listModalClosed")}
            @userListSaving=${()=>this.record("userListSaving")}
            @userListSaved=${this.listSaved}
            @userListError=${e=>this.record(`userListError ${e.detail.error}`)}
          ></ia-userlist-settings>
        </div>

        <div slot="demo" class="panel">
          <div class="log-header">
            <strong>Events</strong>
            <button @click=${()=>this.log=[]}>Clear</button>
          </div>
          ${this.log.length===0?r`<p class="empty">Save or cancel to see events here.</p>`:r`<ol class="log">
                ${this.log.map(e=>r`<li><code>${e}</code></li>`)}
              </ol>`}
        </div>

        <div slot="settings">
          <fieldset>
            <legend>Form</legend>
            <label>
              <input
                type="radio"
                name="list"
                .checked=${!this.editing}
                @change=${()=>this.editing=!1}
              />
              New list (empty form)
            </label>
            <label>
              <input
                type="radio"
                name="list"
                .checked=${this.editing}
                @change=${()=>this.editing=!0}
              />
              Edit "${this.existingList.list_name}" (filled form)
            </label>
          </fieldset>
          <label>
            <input
              type="checkbox"
              .checked=${this.failSaves}
              @change=${e=>this.setFailSaves(e.target.checked)}
            />
            Make saves fail
          </label>
          <button class="open-modal" @click=${this.openModal}>
            Open in a modal
          </button>
        </div>

        <div slot="usage-notes">
          <p>
            The form for creating or editing a user list. The details page's
            Lists button and the profile page's lists tab show it inside a
            <code>modal-manager</code> modal, which supplies the "List settings"
            header and the close button. This demo shows the form on its own;
            "Open in a modal" in the settings shows it the way those pages do.
          </p>
          <p>
            Pass the list to edit as <code>userList</code> to fill the form, or
            leave it unset for an empty one to create a list. Save calls
            <code>updateList</code> when the list has an <code>id</code> and
            <code>createList</code> otherwise, on the
            <code>userListsService</code> it's handed: a
            <code>UserListService</code> from
            <code>@internetarchive/elements/services/userlist-service</code>, or
            anything implementing <code>UserListServiceInterface</code>. This
            demo hands it a real <code>UserListService</code> on the service's
            sample backend, which answers in archive.org's shape and keeps lists
            in memory, so nothing is saved to archive.org. "Make saves fail"
            makes the backend refuse saves the way it refuses one over the list
            limit.
          </p>
          <p>
            Events: <code>userListSaving</code> when a save starts,
            <code>userListSaved</code> with the saved list as
            <code>detail</code>, <code>userListError</code> with the error in
            <code>detail.error</code>, and <code>listModalClosed</code> on
            Cancel. While a save is in progress, Save is disabled and reads
            "Saving…" beside a spinner. Saving a new list clears the form. A
            failed save shows an error message in the form, which clears on the
            next save or when <code>userList</code> changes; tick "Make saves
            fail" to see it.
          </p>
          <p>
            Parts for styling: <code>form</code>, <code>error</code>,
            <code>cancel-button</code> and <code>save-button</code>.
          </p>
          <p>
            The List name field takes focus when the form renders. Set
            <code>.autoFocusListName=\${false}</code> to leave focus where it
            is.
          </p>
        </div>
      </story-template>
    `}get exampleUsage(){return`<ia-userlist-settings${this.editing?`
  .userList=\${${JSON.stringify(this.existingList)}}`:""}
  .userListsService=\${userListsService}
  @listModalClosed=\${closeModal}
  @userListSaved=\${(e) => listSaved(e.detail)}
  @userListError=\${(e) => showError(e.detail.error)}
></ia-userlist-settings>`}setFailSaves(e){this.failSaves=e,this.backend.failSaves=e}record(e){this.log=[e,...this.log].slice(0,y)}static get styles(){return h`
      /* offshoot's create-user-list modal, in px as archive.org's 10px root
         renders it */
      modal-manager {
        display: none;
        --modalTitleLineHeight: 45px;
        --modalTitleFontSize: 18px;
        --modalCloseButtonSize: 20px;
        --modalCloseButtonOffset: 12px;
        --modalHeaderBottomPadding: 0;
        --modalBottomPadding: 20px;
        --modalTopMargin: 50px;
        --modalBottomMargin: 25px;
        --modalWidth: 400px;
      }

      modal-manager[mode='open'] {
        display: block;
      }

      .open-modal {
        margin-top: 8px;
      }

      .panel {
        margin-top: 16px;
        padding: 8px 12px;
        border: 1px solid #ccc;
        border-radius: 4px;
      }

      .log-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .log {
        margin: 8px 0 0;
        padding-left: 20px;
      }

      .log code {
        word-break: break-all;
      }

      .empty {
        margin: 8px 0 0;
        color: #666;
      }

      fieldset {
        margin-bottom: 8px;
      }

      label {
        display: block;
      }
    `}};l([d()],a.prototype,"existingList",2);l([d()],a.prototype,"editing",2);l([d()],a.prototype,"failSaves",2);l([d()],a.prototype,"log",2);l([m("modal-manager")],a.prototype,"modalManager",2);a=l([u("ia-userlist-settings-story")],a);export{a as IAUserListSettingsStory};
