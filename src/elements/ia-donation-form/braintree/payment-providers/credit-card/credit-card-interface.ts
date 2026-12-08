import type * as braintree from 'braintree-web';
import type { PromisedSingletonInterface } from '@src/services/promised-singleton/promised-singleton';
import type { Unsubscribe } from 'nanoevents';

import type { HostedFieldName } from './hosted-field-container';

export interface CreditCardHandlerEvents {
  hostedFieldsRetry: (retryNumber: number) => void;
  hostedFieldsFailed: (error: unknown) => void;
}

export interface CreditCardHandlerInterface {
  instance: PromisedSingletonInterface<braintree.HostedFields | undefined>;
  tokenizeHostedFields(): Promise<
    braintree.HostedFieldsTokenizePayload | undefined
  >;
  focusField(field: HostedFieldName): Promise<void>;
  markFieldErrors(fields: HostedFieldName[]): void;
  removeFieldErrors(fields: HostedFieldName[]): void;
  showErrorMessage(message?: string): void;
  hideErrorMessage(): void;
  on<E extends keyof CreditCardHandlerEvents>(
    event: E,
    callback: CreditCardHandlerEvents[E],
  ): Unsubscribe;
}
