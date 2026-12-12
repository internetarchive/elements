import type * as braintree from 'braintree-web';
import type { PromisedSingletonInterface } from '@src/services/promised-singleton/promised-singleton';

import type { DonationPaymentInfo } from '../../../models/donation-payment-info';
import type { ApplePaySessionDataSourceInterface } from './apple-pay-session-datasource-interface';

export interface ApplePayHandlerInterface {
  /** Undefined when this browser can't make Apple Pay payments */
  instance: PromisedSingletonInterface<braintree.ApplePay | undefined>;
  isAvailable(): Promise<boolean>;
  createPaymentRequest(
    e: Event,
    donationInfo: DonationPaymentInfo,
  ): Promise<ApplePaySessionDataSourceInterface>;
}
