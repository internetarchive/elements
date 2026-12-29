import{r as h,i as v,b as l,m as o,A as f,t as m,a as g,n as u,e as n,c as b}from"./index-Bzbl-KLa.js";import{l as y}from"./localized-decorator-c2u1RJqR.js";import"./ia-button-ClTwNtT6.js";import"./site-CvOA4jER.js";import"./if-defined-CrqG4BTM.js";import"./ia-status-indicator-Cgw6cHom.js";import"./mediatype-web-BkzAMXa8.js";var w=Object.defineProperty,x=Object.getOwnPropertyDescriptor,s=(e,t,a,d)=>{for(var r=d>1?void 0:d?x(t,a):t,p=e.length-1,c;p>=0;p--)(c=e[p])&&(r=(d?c(t,a,r):c(r))||r);return d&&r&&w(t,a,r),r};let i=class extends v{constructor(){super(...arguments),this.autoFocusListName=!0,this.saving=!1,this.saveFailed=!1}willUpdate(e){e.has("userList")&&(this.saveFailed=!1)}firstUpdated(){this.autoFocusListName&&setTimeout(()=>this.listName.focus())}updated(e){e.has("userList")&&this.fillForm()}async saveListDetails(e){if(e.preventDefault(),this.saving)return;this.saving=!0,this.saveFailed=!1,this.dispatchEvent(new Event("userListSaving"));const t=this.userList?.id;try{const a=await this.saveList(t,this.readFormValues());if(!a.success)throw a.error;this.handleSaveSuccess(a.success,t)}catch(a){this.handleSaveError(a)}}emitCloseModalEvent(e){e.preventDefault(),this.dispatchEvent(new Event("listModalClosed"))}saveList(e,t){if(!this.userListsService)throw new Error("ia-userlist-settings has no userListsService");return e?this.userListsService.updateList(e,t):this.userListsService.createList(t)}handleSaveSuccess(e,t){t||this.form.reset(),this.saving=!1,this.dispatchEvent(new CustomEvent("userListSaved",{detail:e}))}handleSaveError(e){this.dispatchEvent(new CustomEvent("userListError",{detail:{error:e}})),this.saving=!1,this.saveFailed=!0}readFormValues(){return{list_name:this.listName.value,description:this.listDescription.value,is_private:this.listPrivate.checked}}fillForm(){this.listId.value=this.userList?.id??"",this.listName.value=this.userList?.list_name??"",this.listDescription.value=this.userList?.description??"",this.listPrivate.checked=this.userList?.is_private??!1}render(){return l`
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
      ${this.saveFailed?o("The list could not be saved. Please try again."):f}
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
    </div>`}static get styles(){return[m,g`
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
      `]}};s([u({type:Object})],i.prototype,"userList",2);s([u({type:Object})],i.prototype,"userListsService",2);s([u({type:Boolean})],i.prototype,"autoFocusListName",2);s([h()],i.prototype,"saving",2);s([h()],i.prototype,"saveFailed",2);s([n("#user-list-form")],i.prototype,"form",2);s([n("#id")],i.prototype,"listId",2);s([n("#name")],i.prototype,"listName",2);s([n("#description")],i.prototype,"listDescription",2);s([n("#private")],i.prototype,"listPrivate",2);i=s([b("ia-userlist-settings"),y()],i);export{i as IAUserListSettings};
