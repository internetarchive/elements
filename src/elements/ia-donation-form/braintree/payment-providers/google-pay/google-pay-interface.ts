import type * as braintree from 'braintree-web';
import type { PromisedSingletonInterface } from '@src/services/promised-singleton/promised-singleton';

export interface GooglePayHandlerInterface {
  paymentsClient: google.payments.api.PaymentsClient;
  instance: PromisedSingletonInterface<braintree.GooglePayment>;

  isBrowserSupported(): Promise<boolean>;
}
