import{r as h,n as v,e as u,c as g,i as f,b as r,m as c,A as y,a as b}from"./index-Q0K4zGHS.js";import{M as L}from"./modal-config-Ckbblf-F.js";import{U as S,S as x}from"./sample-lists-backend-t-3ueGxM.js";import{l as w}from"./localized-decorator-BA8jzMqv.js";import{a as $}from"./theme-styles-BoEOwXPt.js";import"./ia-button-qc0DGDNw.js";import"./modal-manager-CMD79L-O.js";import"./story-template-Ci-oJiO0.js";import"./site-CUYmjBxL.js";/* empty css             */import"./search-type-CZG-0Jk4.js";import"./ia-status-indicator-Ds7MYlAe.js";import"./mediatype-web-Dy_C4Xbg.js";import"./syntax-highlighter-DvLxwkzv.js";var T=Object.defineProperty,E=Object.getOwnPropertyDescriptor,l=(e,t,i,a)=>{for(var s=a>1?void 0:a?E(t,i):t,n=e.length-1,d;n>=0;n--)(d=e[n])&&(s=(a?d(t,i,s):d(s))||s);return a&&s&&T(t,i,s),s};let o=class extends f{constructor(){super(...arguments),this.autoFocusListName=!0,this.saving=!1,this.saveFailed=!1}willUpdate(e){e.has("userList")&&(this.saveFailed=!1)}firstUpdated(){this.autoFocusListName&&setTimeout(()=>this.listName.focus())}updated(e){e.has("userList")&&this.fillForm()}async saveListDetails(e){if(e.preventDefault(),this.saving)return;this.saving=!0,this.saveFailed=!1,this.dispatchEvent(new Event("userListSaving"));const t=this.userList?.id;try{const i=await this.saveList(t,this.readFormValues());if(!i.success)throw i.error;this.handleSaveSuccess(i.success,t)}catch(i){this.handleSaveError(i)}}emitCloseModalEvent(e){e.preventDefault(),this.dispatchEvent(new Event("listModalClosed"))}saveList(e,t){if(!this.userListsService)throw new Error("ia-userlist-settings has no userListsService");return e?this.userListsService.updateList(e,t):this.userListsService.createList(t)}handleSaveSuccess(e,t){t||this.form.reset(),this.saving=!1,this.dispatchEvent(new CustomEvent("userListSaved",{detail:e}))}handleSaveError(e){this.dispatchEvent(new CustomEvent("userListError",{detail:{error:e}})),this.saving=!1,this.saveFailed=!0}readFormValues(){return{list_name:this.listName.value,description:this.listDescription.value,is_private:this.listPrivate.checked}}fillForm(){this.listId.value=this.userList?.id??"",this.listName.value=this.userList?.list_name??"",this.listDescription.value=this.userList?.description??"",this.listPrivate.checked=this.userList?.is_private??!1}render(){return r`
      <section class="new-list">
        <form id="user-list-form" part="form" @submit=${this.saveListDetails}>
          ${this.nameFieldTemplate} ${this.descriptionFieldTemplate}
          ${this.privateFieldTemplate} ${this.errorTemplate}
          ${this.footerTemplate}
        </form>
      </section>
    `}get nameFieldTemplate(){return r`<div class="field">
      <input type="hidden" id="id" />
      <label for="name">${c("List name*")}</label>
      <input type="text" id="name" required />
    </div>`}get descriptionFieldTemplate(){return r`<div class="field">
      <label for="description">${c("Description")}</label>
      <textarea id="description"></textarea>
    </div>`}get privateFieldTemplate(){return r`<div class="field">
      <label for="private">${c("Private list")}</label>
      <input type="checkbox" id="private" />
    </div>`}get errorTemplate(){return r`<p class="error" part="error" role="alert">
      ${this.saveFailed?c("The list could not be saved. Please try again."):y}
    </p>`}get footerTemplate(){return r`<div class="footer field">
      <ia-button
        mode="secondary"
        id="cancel"
        part="cancel-button"
        @click=${this.emitCloseModalEvent}
      >
        ${c("Cancel")}
      </ia-button>
      <ia-button
        mode="primary"
        type="submit"
        id="save-list-settings"
        part="save-button"
        .disabled=${this.saving}
        .loading=${this.saving}
        .loadingText=${c("Saving…")}
      >
        ${c("Save")}
      </ia-button>
    </div>`}static get styles(){return[$,b`
        :host {
          --secondary-cta-border--: var(--secondary-cta-border);
          --color-danger--: var(--color-danger);
          --ia-userlist-settings-width--: var(
            --ia-userlist-settings-width,
            calc(400 * var(--ia-unit, 1px))
          );

          width: var(--ia-userlist-settings-width--);
          max-width: 100%;
          box-sizing: border-box;
          display: block;
          container-type: inline-size;
          padding: var(--ia-space-3--) 0 0 0;
          position: relative;
          font-size: var(--ia-font-size-md--);
        }

        .field {
          margin-bottom: var(--ia-space-2--);
          display: flex;
          align-items: center;
        }

        label {
          flex: 0 0 calc(90 * var(--ia-unit, 1px));
          text-align: left;
          margin-right: var(--ia-space-2--);
          font-weight: var(--ia-font-weight-bold--);
        }

        input[type='text'],
        textarea {
          line-height: var(--ia-font-line-height-normal--);
          padding: var(--ia-space-1--);
          /* Fill the row beside the label, at any form width */
          flex: 1 1 auto;
          min-width: 0;
          box-sizing: border-box;
          font-family: inherit;
          font-size: inherit;
          resize: none;
          border: var(--ia-size-border-width--) solid
            var(--secondary-cta-border--);
          border-radius: var(--ia-radius-default--);
        }

        /* The shared focus ring, inside the border so the form's edges
           can't cut it off. A page that themes the primary fill keeps it as
           the ring color. */
        input[type='text']:focus,
        textarea:focus {
          outline: var(--ia-size-focus-ring--) solid
            var(--ia-theme-primary-cta-fill, var(--ia-color-border-focus--));
          outline-offset: calc(-1 * var(--ia-size-focus-ring--));
        }

        input[type='checkbox'] {
          cursor: pointer;
          margin: 0;
        }

        label[for='private'] {
          cursor: pointer;
        }

        .error {
          margin: 0;
          color: var(--color-danger--);
        }

        .footer {
          flex-wrap: wrap;
          gap: var(--ia-space-2--);
          margin: var(--ia-space-2--) 0 0 0;
          /* Line up with the fields, past the label column and its margin */
          padding-left: calc(100 * var(--ia-unit, 1px));
        }

        /* Too narrow for a label column: labels go above their fields. A
           literal, since a container query can't read a custom property. */
        @container (max-width: 320px) {
          .field:not(.footer) {
            flex-wrap: wrap;
            gap: var(--ia-space-1--);
          }

          label {
            flex-basis: 100%;
            margin-right: 0;
          }

          .footer {
            padding-left: 0;
          }
        }
      `]}};l([v({type:Object})],o.prototype,"userList",2);l([v({type:Object})],o.prototype,"userListsService",2);l([v({type:Boolean})],o.prototype,"autoFocusListName",2);l([h()],o.prototype,"saving",2);l([h()],o.prototype,"saveFailed",2);l([u("#user-list-form")],o.prototype,"form",2);l([u("#id")],o.prototype,"listId",2);l([u("#name")],o.prototype,"listName",2);l([u("#description")],o.prototype,"listDescription",2);l([u("#private")],o.prototype,"listPrivate",2);o=l([g("ia-userlist-settings"),w()],o);var k=Object.defineProperty,M=Object.getOwnPropertyDescriptor,m=(e,t,i,a)=>{for(var s=a>1?void 0:a?M(t,i):t,n=e.length-1,d;n>=0;n--)(d=e[n])&&(s=(a?d(t,i,s):d(s))||s);return a&&s&&k(t,i,s),s};const F=[{label:"Form width",cssVariable:"--ia-userlist-settings-width",defaultValue:"400px",inputType:"text"},{label:"Input border color",cssVariable:"--ia-color-action-secondary-border",defaultValue:"#999999",inputType:"color"},{label:"Error message color",cssVariable:"--ia-color-status-danger",defaultValue:"#e51c23",inputType:"color"},{label:"Save button fill",cssVariable:"--ia-color-action-primary-fill",defaultValue:"#194880",inputType:"color"},{label:"Save button text color",cssVariable:"--ia-color-action-primary-text",defaultValue:"#ffffff",inputType:"color"},{label:"Cancel button fill",cssVariable:"--ia-color-action-secondary-fill",defaultValue:"#333333",inputType:"color"},{label:"Cancel button text color",cssVariable:"--ia-color-action-secondary-text",defaultValue:"#ffffff",inputType:"color"}],C=6;class _{constructor(){this.failSaves=!1,this.backend=new x}async fetchApiResponse(t,i){return await new Promise(a=>setTimeout(a,500)),this.failSaves&&i?.method&&i.method!=="GET"?{success:!1,error:"Bad Request",value:"You have exceeded the maximum number of lists."}:this.backend.fetchApiResponse(t,i)}}let p=class extends f{constructor(){super(...arguments),this.existingList={id:"1",list_name:"Favorite books",description:"Books worth reading twice",is_private:!1},this.editing=!1,this.failSaves=!1,this.log=[],this.backend=new _,this.service=new S({fetchHandler:this.backend,searchService:{},userService:{}}),this.openModal=()=>{const e=new L({title:r`List settings`,headerColor:"#194880",showCloseButton:!0,showHeaderLogo:!1,closeOnBackdropClick:!0}),t=r`
      <ia-userlist-settings
        .userList=${this.editing?this.existingList:void 0}
        .userListsService=${this.service}
        @listModalClosed=${()=>{this.record("listModalClosed"),this.modalManager.closeModal()}}
        @userListSaving=${()=>this.record("userListSaving")}
        @userListSaved=${i=>{this.listSaved(i),this.modalManager.closeModal()}}
        @userListError=${i=>this.record(`userListError ${i.detail.error}`)}
      ></ia-userlist-settings>
    `;this.modalManager.showModal({config:e,customModalContent:t})},this.listSaved=e=>{if(this.record(`userListSaved ${JSON.stringify(e.detail)}`),this.editing){const{id:t,list_name:i,description:a,is_private:s}=e.detail;this.existingList={id:String(t),list_name:i,description:a,is_private:s}}}}render(){return r`
      <story-template
        elementTag="ia-userlist-settings"
        elementClassName="IAUserListSettings"
        .styleInputData=${{settings:F}}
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
></ia-userlist-settings>`}setFailSaves(e){this.failSaves=e,this.backend.failSaves=e}record(e){this.log=[e,...this.log].slice(0,C)}static get styles(){return b`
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
    `}};m([h()],p.prototype,"existingList",2);m([h()],p.prototype,"editing",2);m([h()],p.prototype,"failSaves",2);m([h()],p.prototype,"log",2);m([u("modal-manager")],p.prototype,"modalManager",2);p=m([g("ia-userlist-settings-story")],p);export{p as IAUserListSettingsStory};
