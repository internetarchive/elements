import type { CSSResultGroup, PropertyValues, TemplateResult } from 'lit';
import { html, css, LitElement, nothing } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { localized, msg } from '@lit/localize';
import { customElement } from '@src/utils/custom-element';
import themeStyles from '@src/themes/theme-styles';

import type { Result } from '@src/services/result-type/result-type';
import type { UserListServiceInterface } from '@src/services/userlist-service/userlist-service-interface';
import type { UserListError } from '@src/services/userlist-service/userlist-error';
import type {
  UserList,
  UserListOptions,
} from '@src/services/userlist-service/models';
import type { UserListModel } from './models';

import '@src/elements/ia-button/ia-button';

export type { UserListModel } from './models';

/**
 * The form for creating or editing a user list: its name, description and
 * privacy. Saving goes through the given `userListsService`.
 *
 * @fires listModalClosed - Cancel was clicked
 * @fires userListSaving - A save has started
 * @fires userListSaved - The list was saved; `detail` is the saved `UserList`
 * @fires userListError - The save failed; `detail.error` holds the error
 *
 * A failed save shows an error message in the form.
 */
@customElement('ia-userlist-settings')
@localized()
export class IAUserListSettings extends LitElement {
  /**
   * The list to edit. Leave unset, or without an `id`, to create a new list.
   */
  @property({ type: Object }) userList?: UserListModel;

  /**
   * User lists service to use for creating/updating lists
   */
  @property({ type: Object }) userListsService?: UserListServiceInterface;

  /**
   * Whether to focus the List name field when the form first renders.
   * Set `.autoFocusListName=${false}` to leave focus where it is.
   */
  @property({ type: Boolean }) autoFocusListName = true;

  /** Whether a save is in progress, which disables the Save button */
  @state() private saving = false;

  /** Whether the last save failed, which shows an error message */
  @state() private saveFailed = false;

  @query('#user-list-form') private form!: HTMLFormElement;

  @query('#id') private listId!: HTMLInputElement;

  @query('#name') private listName!: HTMLInputElement;

  @query('#description') private listDescription!: HTMLTextAreaElement;

  @query('#private') private listPrivate!: HTMLInputElement;

  protected willUpdate(changed: PropertyValues<this>): void {
    // A failed save's message belongs to the list it was for
    if (changed.has('userList')) this.saveFailed = false;
  }

  protected firstUpdated(): void {
    if (!this.autoFocusListName) return;
    // modal-manager focuses its own template once the content has rendered,
    // so wait a task to land after it.
    setTimeout(() => this.listName.focus());
  }

  protected updated(changed: PropertyValues<this>): void {
    if (changed.has('userList')) this.fillForm();
  }

  /** Saves the form through the service, on submit */
  private async saveListDetails(event: Event): Promise<void> {
    event.preventDefault();
    // Enter in a field still submits while Save is disabled, so a save in
    // progress would otherwise start a second one
    if (this.saving) return;
    this.saving = true;
    this.saveFailed = false;
    this.dispatchEvent(new Event('userListSaving'));

    const listId = this.userList?.id;
    try {
      const response = await this.saveList(listId, this.readFormValues());
      if (!response.success) throw response.error;
      this.handleSaveSuccess(response.success, listId);
    } catch (error) {
      this.handleSaveError(error);
    }
  }

  private emitCloseModalEvent(e: Event): void {
    e.preventDefault();
    this.dispatchEvent(new Event('listModalClosed'));
  }

  /** Updates the list being edited, or creates a new one when there's no id */
  private saveList(
    listId: string | undefined,
    options: UserListOptions,
  ): Promise<Result<UserList, UserListError>> {
    if (!this.userListsService) {
      throw new Error('ia-userlist-settings has no userListsService');
    }

    return listId
      ? this.userListsService.updateList(listId, options)
      : this.userListsService.createList(options);
  }

  private handleSaveSuccess(list: UserList, listId?: string): void {
    // A new list's form is cleared for the next one. An edited list's
    // form already shows what was saved.
    if (!listId) this.form.reset();
    this.saving = false;

    this.dispatchEvent(
      new CustomEvent<UserList>('userListSaved', { detail: list }),
    );
  }

  private handleSaveError(error: unknown): void {
    this.dispatchEvent(
      new CustomEvent('userListError', {
        detail: { error },
      }),
    );

    this.saving = false;
    this.saveFailed = true;
  }

  /** The list details as typed into the form */
  private readFormValues(): UserListOptions {
    return {
      list_name: this.listName.value,
      description: this.listDescription.value,
      is_private: this.listPrivate.checked,
    };
  }

  /**
   * Fills the fields from `userList`, or empties them for a new list. Only runs
   * when `userList` changes, so other renders leave what's been typed alone.
   */
  private fillForm(): void {
    this.listId.value = this.userList?.id ?? '';
    this.listName.value = this.userList?.list_name ?? '';
    this.listDescription.value = this.userList?.description ?? '';
    this.listPrivate.checked = this.userList?.is_private ?? false;
  }

  render(): TemplateResult {
    return html`
      <section class="new-list">
        <form id="user-list-form" part="form" @submit=${this.saveListDetails}>
          ${this.nameFieldTemplate} ${this.descriptionFieldTemplate}
          ${this.privateFieldTemplate} ${this.errorTemplate}
          ${this.footerTemplate}
        </form>
      </section>
    `;
  }

  private get nameFieldTemplate(): TemplateResult {
    return html`<div class="field">
      <input type="hidden" id="id" />
      <label for="name">${msg('List name*')}</label>
      <input type="text" id="name" required />
    </div>`;
  }

  private get descriptionFieldTemplate(): TemplateResult {
    return html`<div class="field">
      <label for="description">${msg('Description')}</label>
      <textarea id="description"></textarea>
    </div>`;
  }

  private get privateFieldTemplate(): TemplateResult {
    return html`<div class="field">
      <label for="private">${msg('Private list')}</label>
      <input type="checkbox" id="private" />
    </div>`;
  }

  private get errorTemplate(): TemplateResult {
    return html`<p class="error" part="error" role="alert">
      ${this.saveFailed
        ? msg('The list could not be saved. Please try again.')
        : nothing}
    </p>`;
  }

  private get footerTemplate(): TemplateResult {
    return html`<div class="footer field">
      <ia-button
        mode="secondary"
        id="cancel"
        part="cancel-button"
        @click=${this.emitCloseModalEvent}
      >
        ${msg('Cancel')}
      </ia-button>
      <ia-button
        mode="primary"
        type="submit"
        id="save-list-settings"
        part="save-button"
        .disabled=${this.saving}
        .loading=${this.saving}
        .loadingText=${msg('Saving…')}
      >
        ${msg('Save')}
      </ia-button>
    </div>`;
  }

  static get styles(): CSSResultGroup {
    return [
      themeStyles,
      css`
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
      `,
    ];
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ia-userlist-settings': IAUserListSettings;
  }
}
