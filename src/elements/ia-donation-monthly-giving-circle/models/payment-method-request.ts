import type { DonorContactInfo } from '../../ia-donation-form/models/donor-contact-info';
import type { PaymentProvider } from '../../ia-donation-form/models/payment-provider';

export type BTPaymentMethodUpdate = {
  description: string;
  nonce: string;
  type: string;
  details: {
    cardType?: string;
    lastFour?: string;
    lastTwo?: string;
    bin?: string;
    expirationMonth?: string;
    expirationYear?: string;
    description?: string;
    email?: string;
    username?: string;
  };
};

export class PaymentMethodRequest {
  paymentMethodInfo: BTPaymentMethodUpdate;
  donorContactInfo: Partial<DonorContactInfo>;
  paymentProvider: PaymentProvider | 'unknown';

  constructor(params: {
    paymentMethodInfo: BTPaymentMethodUpdate;
    donorContactInfo: Partial<DonorContactInfo>;
    paymentProvider?: PaymentProvider;
  }) {
    this.paymentMethodInfo = params.paymentMethodInfo;
    this.donorContactInfo = params.donorContactInfo;
    this.paymentProvider = params.paymentProvider ?? 'unknown';
  }
}
