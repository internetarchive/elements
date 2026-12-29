import{r as h,i as v,b as l,m as o,A as m,t as f,a as g,n as u,e as n,c as b}from"./index-DkCRJfCU.js";import{l as x}from"./localized-decorator-Dow6W2Yn.js";import"./ia-button-isHJYg6y.js";import"./site-CvOA4jER.js";import"./if-defined-C8HGGxie.js";import"./ia-status-indicator-DHhCzlxr.js";import"./mediatype-web-B0wwysdj.js";var y=Object.defineProperty,w=Object.getOwnPropertyDescriptor,s=(e,t,r,p)=>{for(var a=p>1?void 0:p?w(t,r):t,d=e.length-1,c;d>=0;d--)(c=e[d])&&(a=(p?c(t,r,a):c(a))||a);return p&&a&&y(t,r,a),a};let i=class extends v{constructor(){super(...arguments),this.autoFocusListName=!0,this.saving=!1,this.saveFailed=!1}willUpdate(e){e.has("userList")&&(this.saveFailed=!1)}firstUpdated(){this.autoFocusListName&&setTimeout(()=>this.listName.focus())}updated(e){e.has("userList")&&this.fillForm()}async saveListDetails(e){if(e.preventDefault(),this.saving)return;this.saving=!0,this.saveFailed=!1,this.dispatchEvent(new Event("userListSaving"));const t=this.userList?.id;try{const r=await this.saveList(t,this.readFormValues());if(!r.success)throw r.error;this.handleSaveSuccess(r.success,t)}catch(r){this.handleSaveError(r)}}emitCloseModalEvent(e){e.preventDefault(),this.dispatchEvent(new Event("listModalClosed"))}saveList(e,t){if(!this.userListsService)throw new Error("ia-userlist-settings has no userListsService");return e?this.userListsService.updateList(e,t):this.userListsService.createList(t)}handleSaveSuccess(e,t){t||this.form.reset(),this.saving=!1,this.dispatchEvent(new CustomEvent("userListSaved",{detail:e}))}handleSaveError(e){this.dispatchEvent(new CustomEvent("userListError",{detail:{error:e}})),this.saving=!1,this.saveFailed=!0}readFormValues(){return{list_name:this.listName.value,description:this.listDescription.value,is_private:this.listPrivate.checked}}fillForm(){this.listId.value=this.userList?.id??"",this.listName.value=this.userList?.list_name??"",this.listDescription.value=this.userList?.description??"",this.listPrivate.checked=this.userList?.is_private??!1}render(){return l`
      <section class="new-list">
        <form id="user-list-form" part="form" @submit=${this.saveListDetails}>
          ${this.nameFieldTemplate} ${this.descriptionFieldTemplate}
          ${this.privateFieldTemplate} ${this.errorTemplate}
          ${this.footerTemplate}
        </form>
      </section>
    `}get nameFieldTemplate(){return l`<div class="field">
      <input type="hidden" id="id" />
      <label for="name">${o("List name*")}</label>
      <input type="text" id="name" required />
    </div>`}get descriptionFieldTemplate(){return l`<div class="field">
      <label for="description">${o("Description")}</label>
      <textarea id="description"></textarea>
    </div>`}get privateFieldTemplate(){return l`<div class="field">
      <label for="private">${o("Private list")}</label>
      <input type="checkbox" id="private" />
    </div>`}get errorTemplate(){return l`<p class="error" part="error" role="alert">
      ${this.saveFailed?o("The list could not be saved. Please try again."):m}
    </p>`}get footerTemplate(){return l`<div class="footer field">
      <ia-button
        mode="secondary"
        id="cancel"
        part="cancel-button"
        @click=${this.emitCloseModalEvent}
      >
        ${o("Cancel")}
      </ia-button>
      <ia-button
        mode="primary"
        type="submit"
        id="save-list-settings"
        part="save-button"
        .disabled=${this.saving}
        .loading=${this.saving}
        .loadingText=${o("Saving…")}
      >
        ${o("Save")}
      </ia-button>
    </div>`}static get styles(){return[f,g`
        :host {
          --secondary-cta-border--: var(--secondary-cta-border);
          --color-danger--: var(--color-danger);
          --primary-cta-fill--: var(--primary-cta-fill);
          --ia-userlist-settings-width--: var(
            --ia-userlist-settings-width,
            400px
          );

          width: var(--ia-userlist-settings-width--);
          max-width: 100%;
          box-sizing: border-box;
          display: block;
          container-type: inline-size;
          padding: 15px 0 0 0;
          position: relative;
          font-size: 14px;
        }

        .field {
          margin-bottom: 10px;
          display: flex;
          align-items: center;
        }

        label {
          flex: 0 0 90px;
          text-align: left;
          margin-right: 10px;
          font-weight: 700;
        }

        input[type='text'],
        textarea {
          line-height: 20px;
          padding: 5px;
          /* Fill the row beside the label, at any form width */
          flex: 1 1 auto;
          min-width: 0;
          box-sizing: border-box;
          font-family: inherit;
          font-size: inherit;
          resize: none;
          border-style: solid;
          border-radius: 4px;
          border-width: 1px;
          border-color: var(--secondary-cta-border--);
        }

        /* Inside the border, so the form's edges can't cut it off */
        input[type='text']:focus,
        textarea:focus {
          outline-width: 2px;
          outline-style: solid;
          outline-color: var(--primary-cta-fill--);
          outline-offset: -2px;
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
          gap: 10px;
          margin: 10px 0 0 0;
          /* Line up with the fields, past the label column */
          padding-left: 100px;
        }

        /* Too narrow for a label column: labels go above their fields */
        @container (max-width: 320px) {
          .field:not(.footer) {
            flex-wrap: wrap;
            gap: 5px;
          }

          label {
            flex-basis: 100%;
            margin-right: 0;
          }

          .footer {
            padding-left: 0;
          }
        }
      `]}};s([u({type:Object})],i.prototype,"userList",2);s([u({type:Object})],i.prototype,"userListsService",2);s([u({type:Boolean})],i.prototype,"autoFocusListName",2);s([h()],i.prototype,"saving",2);s([h()],i.prototype,"saveFailed",2);s([n("#user-list-form")],i.prototype,"form",2);s([n("#id")],i.prototype,"listId",2);s([n("#name")],i.prototype,"listName",2);s([n("#description")],i.prototype,"listDescription",2);s([n("#private")],i.prototype,"listPrivate",2);i=s([b("ia-userlist-settings"),x()],i);export{i as IAUserListSettings};
