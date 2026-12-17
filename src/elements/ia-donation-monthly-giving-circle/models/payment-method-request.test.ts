import { describe, expect, test } from 'vitest';

import { PaymentProvider } from '../../ia-donation-form/models/payment-provider';
import {
  PaymentMethodRequest,
  type BTPaymentMethodUpdate,
} from './payment-method-request';

const emptyInfo: BTPaymentMethodUpdate = {
  description: '',
  nonce: '',
  type: '',
  details: {},
};

describe('PaymentMethodRequest', () => {
  test('assigns paymentMethodInfo', () => {
    const info: BTPaymentMethodUpdate = {
      description: 'Visa ending in 1234',
      nonce: 'nonce_abc',
      type: 'CreditCard',
      details: { cardType: 'Visa', lastFour: '1234' },
    };
    const req = new PaymentMethodRequest({
      paymentMethodInfo: info,
      donorContactInfo: {},
      paymentProvider: PaymentProvider.CreditCard,
    });
    expect(req.paymentMethodInfo).to.equal(info);
  });

  test('assigns donorContactInfo', () => {
    const donor = {};
    const req = new PaymentMethodRequest({
      paymentMethodInfo: emptyInfo,
      donorContactInfo: donor,
      paymentProvider: PaymentProvider.CreditCard,
    });
    expect(req.donorContactInfo).to.equal(donor);
  });

  test('assigns paymentProvider', () => {
    const req = new PaymentMethodRequest({
      paymentMethodInfo: emptyInfo,
      donorContactInfo: {},
      paymentProvider: PaymentProvider.CreditCard,
    });
    expect(req.paymentProvider).to.equal(PaymentProvider.CreditCard);
  });

  test('defaults paymentProvider to "unknown" when not provided', () => {
    const req = new PaymentMethodRequest({
      paymentMethodInfo: emptyInfo,
      donorContactInfo: {},
      paymentProvider: undefined,
    });
    expect(req.paymentProvider).to.equal('unknown');
  });
});
