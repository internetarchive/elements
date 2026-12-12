import type * as braintree from 'braintree-web';
import type { PromisedSingletonInterface } from '@src/services/promised-singleton/promised-singleton';

export interface VenmoHandlerInterface {
  instance: PromisedSingletonInterface<braintree.Venmo>;

  isBrowserSupported(): Promise<boolean>;
  startPayment(): Promise<braintree.VenmoTokenizePayload>;
}
