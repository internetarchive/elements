import { describe, expect, test } from 'vitest';

import { PaymentProvider } from '../../ia-donation-form/models/payment-provider';
import {
  makeBtData,
  makePlan,
} from '../test-helpers/mock-monthly-giving-service.test-helpers';
import { PaymentMethodRequest } from './payment-method-request';
import { MonthlyPlan, type BtData, type Plan } from './plan';

describe('MonthlyPlan', () => {
  describe('constructor', () => {
    test('assigns the plan object', () => {
      const plan = makePlan();
      const mp = new MonthlyPlan(plan);
      expect(mp.plan).to.equal(plan);
    });
    test('sets currency from plan', () => {
      const mp = new MonthlyPlan(makePlan({ currency: 'EUR' }));
      expect(mp.currency).to.equal('EUR');
    });
    test('defaults currency to USD when not provided', () => {
      const plan = makePlan();
      (plan as Partial<Plan>).currency = undefined;
      const mp = new MonthlyPlan(plan);
      expect(mp.currency).to.equal('USD');
    });
  });
  describe('id', () => {
    test('returns the plan token', () => {
      const mp = new MonthlyPlan(makePlan({ token: 'my-token' }));
      expect(mp.id).to.equal('my-token');
    });
  });
  describe('amount', () => {
    test('returns the plan amount as a number', () => {
      const mp = new MonthlyPlan(makePlan({ amount: 25 }));
      expect(mp.amount).to.equal(25);
    });
  });
  describe('amountFormatted', () => {
    test('returns currency-formatted amount for USD', () => {
      const mp = new MonthlyPlan(makePlan({ amount: 10 }));
      expect(mp.amountFormatted).to.equal('$10.00');
    });
    test('handles fractional amounts', () => {
      const mp = new MonthlyPlan(makePlan({ amount: 7.5 }));
      expect(mp.amountFormatted).to.equal('$7.50');
    });
    test('formats non-USD currency', () => {
      const mp = new MonthlyPlan(makePlan({ amount: 25, currency: 'EUR' }));
      expect(mp.amountFormatted).to.equal('€25.00');
    });
  });
  describe('payment', () => {
    test('returns btdata', () => {
      const btdata = makeBtData();
      const mp = new MonthlyPlan(makePlan({ btdata }));
      expect(mp.payment).to.equal(btdata);
    });
  });
  describe('nextBillingDate', () => {
    test('returns the ISO date string', () => {
      const mp = new MonthlyPlan(makePlan());
      expect(mp.nextBillingDate).to.equal('2024-08-15 00:00:00');
    });
    test('returns empty string when payment is null', () => {
      const mp = new MonthlyPlan(
        makePlan({ btdata: null as unknown as BtData }),
      );
      expect(mp.nextBillingDate).to.equal('');
    });
  });
  describe('nextBillingDateLocale', () => {
    test('returns a locale-formatted date string', () => {
      const mp = new MonthlyPlan(makePlan());
      // Just verify it's a non-empty string (locale varies by environment)
      expect(mp.nextBillingDateLocale).to.be.a('string');
      expect(mp.nextBillingDateLocale).to.not.equal('not found');
      expect(mp.nextBillingDateLocale.length).to.be.greaterThan(0);
    });
    test('returns "not found" when date is empty', () => {
      const btdata = makeBtData();
      btdata.nextBillingDate.date = '';
      const mp = new MonthlyPlan(makePlan({ btdata }));
      expect(mp.nextBillingDateLocale).to.equal('not found');
    });
    test('formats dates in UTC to avoid timezone shift', () => {
      const btdata = makeBtData({
        nextBillingDate: {
          date: '2024-09-01 00:00:00.000000',
          timezone_type: 3,
          timezone: 'UTC',
        },
      });
      const mp = new MonthlyPlan(makePlan({ btdata }));
      expect(mp.nextBillingDateLocale).to.equal('Sep 1, 2024');
    });
    test('returns "Invalid date" for an invalid date string', () => {
      const btdata = makeBtData({
        nextBillingDate: {
          date: 'not-a-date',
          timezone_type: 3,
          timezone: 'UTC',
        },
      });
      const mp = new MonthlyPlan(makePlan({ btdata }));
      expect(mp.nextBillingDateLocale).to.equal('Invalid date');
    });
    test('returns "Invalid date" for an out-of-range date string', () => {
      const btdata = makeBtData({
        nextBillingDate: {
          date: '2024-13-01',
          timezone_type: 3,
          timezone: 'UTC',
        },
      });
      const mp = new MonthlyPlan(makePlan({ btdata }));
      expect(mp.nextBillingDateLocale).to.equal('Invalid date');
    });
  });
  describe('lastBillingDateLocale', () => {
    test('returns a locale-formatted date string', () => {
      const mp = new MonthlyPlan(makePlan());
      expect(mp.lastBillingDateLocale).to.be.a('string');
      expect(mp.lastBillingDateLocale.length).to.be.greaterThan(0);
    });
    test('returns empty string when lastBillingDate.date is null', () => {
      const btdata = makeBtData();
      btdata.lastBillingDate!.date = null;
      const mp = new MonthlyPlan(makePlan({ btdata }));
      expect(mp.lastBillingDateLocale).to.equal('');
    });
    test('formats dates in UTC to avoid timezone shift', () => {
      const btdata = makeBtData({
        lastBillingDate: {
          date: '2024-07-01 00:00:00.000000',
          timezone_type: 3,
          timezone: 'UTC',
        },
      });
      const mp = new MonthlyPlan(makePlan({ btdata }));
      expect(mp.lastBillingDateLocale).to.equal('Jul 1, 2024');
    });
    test('returns "Invalid date" for an invalid date string', () => {
      const btdata = makeBtData({
        lastBillingDate: {
          date: 'garbage',
          timezone_type: 3,
          timezone: 'UTC',
        },
      });
      const mp = new MonthlyPlan(makePlan({ btdata }));
      expect(mp.lastBillingDateLocale).to.equal('Invalid date');
    });
    test('returns "Invalid date" for an out-of-range date string', () => {
      const btdata = makeBtData({
        lastBillingDate: {
          date: '2024-13-01',
          timezone_type: 3,
          timezone: 'UTC',
        },
      });
      const mp = new MonthlyPlan(makePlan({ btdata }));
      expect(mp.lastBillingDateLocale).to.equal('Invalid date');
    });
  });
  describe('hasBeenCancelled', () => {
    test('returns false by default', () => {
      const mp = new MonthlyPlan(makePlan());
      expect(mp.hasBeenCancelled).to.equal(false);
    });
    test('returns true when isCancelled is true', () => {
      const mp = new MonthlyPlan(makePlan({ isCancelled: true }));
      expect(mp.hasBeenCancelled).to.equal(true);
    });
  });
  describe('isTest', () => {
    test('returns the is_test value', () => {
      const mp = new MonthlyPlan(makePlan({ is_test: true }));
      expect(mp.isTest).to.equal(true);
    });
  });
  describe('setAmount', () => {
    test('updates the amount and stores old amount', () => {
      const mp = new MonthlyPlan(makePlan({ amount: 5 }));
      mp.setAmount(20);
      expect(mp.amount).to.equal(20);
      expect(mp.plan.oldAmount).to.equal(5);
    });
  });
  describe('setNextBillingDate', () => {
    test('updates the date and stores old date', () => {
      const mp = new MonthlyPlan(makePlan());
      const oldDate = mp.nextBillingDate;
      mp.setNextBillingDate('2024-09-01 00:00:00');
      expect(mp.nextBillingDate).to.equal('2024-09-01 00:00:00');
      expect(mp.payment?.nextBillingDate.oldDate).to.equal(oldDate);
    });
    test('does nothing when payment is null', () => {
      const mp = new MonthlyPlan(
        makePlan({ btdata: null as unknown as BtData }),
      );
      mp.setNextBillingDate('2024-09-01 00:00:00');
      expect(mp.payment).to.equal(null);
    });
  });
  describe('cancelPlan', () => {
    test('sets isCancelled to true', () => {
      const mp = new MonthlyPlan(makePlan());
      expect(mp.hasBeenCancelled).to.equal(false);
      mp.cancelPlan();
      expect(mp.hasBeenCancelled).to.equal(true);
    });
  });
  describe('setNewProcessorId', () => {
    test('updates processor_id and stores old value', () => {
      const mp = new MonthlyPlan(makePlan({ processor_id: 'proc_old' }));
      mp.setNewProcessorId('proc_new');
      expect(mp.plan.processor_id).to.equal('proc_new');
      expect(mp.plan.oldProcessorId).to.equal('proc_old');
    });
    test('stores undefined as old when no previous processor_id', () => {
      const mp = new MonthlyPlan(makePlan());
      mp.setNewProcessorId('proc_new');
      expect(mp.plan.processor_id).to.equal('proc_new');
      expect(mp.plan.oldProcessorId).to.equal(undefined);
    });
  });
  describe('setNewPaymentMethod', () => {
    test('merges new payment method into btdata and stores old', () => {
      const mp = new MonthlyPlan(makePlan());
      const oldBtData = mp.payment;
      const request = new PaymentMethodRequest({
        paymentMethodInfo: {
          description: 'New card',
          nonce: 'nonce_123',
          type: 'CreditCard',
          details: {
            cardType: 'Mastercard',
            lastFour: '5678',
            expirationMonth: '06',
            expirationYear: '2028',
          },
        },
        donorContactInfo: {},
        paymentProvider: PaymentProvider.CreditCard,
      });
      mp.setNewPaymentMethod(request);
      expect(mp.plan.old_btData).to.equal(oldBtData);
      expect(mp.plan.btdata.cardType).to.equal('Mastercard');
      expect(mp.plan.btdata.last4).to.equal('5678');
      expect(mp.plan.btdata.expirationMonth).to.equal('06');
      expect(mp.plan.btdata.expirationYear).to.equal('2028');
      // Existing fields preserved via spread
      expect(mp.plan.btdata.billingDayOfMonth).to.equal(15);
    });
    test('defaults last4 to "unknown" when lastFour is not provided', () => {
      const mp = new MonthlyPlan(makePlan());
      const request = new PaymentMethodRequest({
        paymentMethodInfo: {
          description: 'PayPal',
          nonce: 'nonce_456',
          type: 'PayPal',
          details: {},
        },
        donorContactInfo: {},
        paymentProvider: PaymentProvider.CreditCard,
      });
      mp.setNewPaymentMethod(request);
      expect(mp.plan.btdata.last4).to.equal('unknown');
    });
    test('preserves nextBillingDate and lastBillingDate through the merge', () => {
      const mp = new MonthlyPlan(makePlan());
      const request = new PaymentMethodRequest({
        paymentMethodInfo: {
          description: 'New card',
          nonce: 'nonce_789',
          type: 'CreditCard',
          details: {
            cardType: 'Amex',
            lastFour: '9999',
          },
        },
        donorContactInfo: {},
        paymentProvider: PaymentProvider.CreditCard,
      });
      mp.setNewPaymentMethod(request);
      expect(mp.plan.btdata.nextBillingDate.date).to.equal(
        '2024-08-15 00:00:00',
      );
      expect(mp.plan.btdata.lastBillingDate?.date).to.equal(
        '2024-07-15 00:00:00',
      );
    });
    test('preserves status field through the merge', () => {
      const mp = new MonthlyPlan(makePlan());
      const request = new PaymentMethodRequest({
        paymentMethodInfo: {
          description: 'New card',
          nonce: 'nonce_abc',
          type: 'CreditCard',
          details: {
            cardType: 'Visa',
            lastFour: '1111',
          },
        },
        donorContactInfo: {},
        paymentProvider: PaymentProvider.CreditCard,
      });
      mp.setNewPaymentMethod(request);
      expect(mp.plan.btdata.status).to.equal('Active');
      expect(mp.plan.btdata.paymentMethodType).to.equal('CreditCard');
    });
    test('stores old_btData as a snapshot when called twice', () => {
      const mp = new MonthlyPlan(makePlan());
      const firstRequest = new PaymentMethodRequest({
        paymentMethodInfo: {
          description: 'First update',
          nonce: 'nonce_1',
          type: 'CreditCard',
          details: {
            cardType: 'Mastercard',
            lastFour: '2222',
            expirationMonth: '03',
            expirationYear: '2027',
          },
        },
        donorContactInfo: {},
        paymentProvider: PaymentProvider.CreditCard,
      });
      mp.setNewPaymentMethod(firstRequest);
      const afterFirstUpdate = mp.plan.btdata;
      const secondRequest = new PaymentMethodRequest({
        paymentMethodInfo: {
          description: 'Second update',
          nonce: 'nonce_2',
          type: 'CreditCard',
          details: {
            cardType: 'Amex',
            lastFour: '3333',
            expirationMonth: '11',
            expirationYear: '2029',
          },
        },
        donorContactInfo: {},
        paymentProvider: PaymentProvider.CreditCard,
      });
      mp.setNewPaymentMethod(secondRequest);
      // old_btData should be the intermediate state, not the original
      expect(mp.plan.old_btData).to.equal(afterFirstUpdate);
      expect(mp.plan.btdata.cardType).to.equal('Amex');
      expect(mp.plan.btdata.last4).to.equal('3333');
    });
    test('handles PayPal details: sets paypalEmail, clears card fields, updates paymentMethodType', () => {
      const btdata = makeBtData({
        paymentMethodType: 'creditCard',
        last4: '1234',
        cardType: 'Visa',
        expirationMonth: '12',
        expirationYear: '2025',
      });
      const mp = new MonthlyPlan(makePlan({ btdata }));
      const request = new PaymentMethodRequest({
        paymentMethodInfo: {
          description: 'PayPal - new-donor@example.com',
          nonce: 'nonce_pp',
          type: 'PayPalAccount',
          details: {
            email: 'new-donor@example.com',
          },
        },
        donorContactInfo: {},
        paymentProvider: PaymentProvider.PayPal,
      });
      mp.setNewPaymentMethod(request);
      expect(mp.plan.btdata.paypalEmail).to.equal('new-donor@example.com');
      expect(mp.plan.btdata.paymentMethodType).to.equal('PayPal');
      expect(mp.plan.btdata.last4).to.equal(null);
      expect(mp.plan.btdata.cardType).to.equal(null);
      expect(mp.plan.btdata.expirationMonth).to.equal(null);
      expect(mp.plan.btdata.expirationYear).to.equal(null);
    });
    test("sets paypalEmail to 'not_found' when details.email is missing", () => {
      const mp = new MonthlyPlan(makePlan({ btdata: makeBtData({}) }));
      const request = new PaymentMethodRequest({
        paymentMethodInfo: {
          description: '',
          nonce: 'nonce_pp',
          type: 'PayPalAccount',
          details: {},
        },
        donorContactInfo: {},
        paymentProvider: PaymentProvider.PayPal,
      });
      mp.setNewPaymentMethod(request);
      expect(mp.plan.btdata.paypalEmail).to.equal('not_found');
      expect(mp.plan.btdata.paymentMethodType).to.equal('PayPal');
    });
    test('saves old btData snapshot when switching to PayPal', () => {
      const btdata = makeBtData({
        paymentMethodType: 'creditCard',
        last4: '4321',
        cardType: 'Visa',
      });
      const mp = new MonthlyPlan(makePlan({ btdata }));
      const request = new PaymentMethodRequest({
        paymentMethodInfo: {
          description: 'PayPal - donor@example.com',
          nonce: 'nonce_pp',
          type: 'PayPalAccount',
          details: { email: 'donor@example.com' },
        },
        donorContactInfo: {},
        paymentProvider: PaymentProvider.PayPal,
      });
      mp.setNewPaymentMethod(request);
      expect(mp.plan.old_btData?.last4).to.equal('4321');
      expect(mp.plan.old_btData?.cardType).to.equal('Visa');
    });
    test('handles Venmo details with venmoUsername on original btdata', () => {
      const btdata = makeBtData({
        paymentMethodType: 'Venmo',
        venmoUsername: '@donor',
        last4: null,
        cardType: null,
      });
      const mp = new MonthlyPlan(makePlan({ btdata }));
      const request = new PaymentMethodRequest({
        paymentMethodInfo: {
          description: 'New Venmo',
          nonce: 'nonce_venmo',
          type: 'Venmo',
          details: {},
        },
        donorContactInfo: {},
        paymentProvider: PaymentProvider.CreditCard,
      });
      mp.setNewPaymentMethod(request);
      expect(mp.plan.btdata.venmoUsername).to.equal('@donor');
      expect(mp.plan.btdata.last4).to.equal('unknown');
    });
    test('sets venmoUsername when switching to Venmo provider', () => {
      const btdata = makeBtData({
        paymentMethodType: 'creditCard',
        last4: '1234',
        cardType: 'Visa',
      });
      const mp = new MonthlyPlan(makePlan({ btdata }));
      const request = new PaymentMethodRequest({
        paymentMethodInfo: {
          description: 'Venmo - @newuser',
          nonce: 'nonce_venmo',
          type: 'Venmo',
          details: { username: '@newuser' },
        },
        donorContactInfo: {},
        paymentProvider: PaymentProvider.Venmo,
      });
      mp.setNewPaymentMethod(request);
      expect(mp.plan.btdata.venmoUsername).to.equal('@newuser');
      expect(mp.plan.btdata.paymentMethodType).to.equal('Venmo');
      expect(mp.plan.btdata.last4).to.equal(null);
      expect(mp.plan.btdata.cardType).to.equal(null);
    });
    test('Venmo branch clears expirationMonth and expirationYear', () => {
      const btdata = makeBtData({
        paymentMethodType: 'creditCard',
        last4: '1234',
        cardType: 'Visa',
        expirationMonth: '12',
        expirationYear: '2025',
      });
      const mp = new MonthlyPlan(makePlan({ btdata }));
      const request = new PaymentMethodRequest({
        paymentMethodInfo: {
          description: 'Venmo - @newuser',
          nonce: 'nonce_venmo',
          type: 'Venmo',
          details: { username: '@newuser' },
        },
        donorContactInfo: {},
        paymentProvider: PaymentProvider.Venmo,
      });
      mp.setNewPaymentMethod(request);
      expect(mp.plan.btdata.expirationMonth).to.equal(null);
      expect(mp.plan.btdata.expirationYear).to.equal(null);
    });
    test('sets cardType and last4 when switching to Google Pay provider', () => {
      const btdata = makeBtData({
        paymentMethodType: 'Venmo',
        venmoUsername: '@donor',
        last4: null,
        cardType: null,
      });
      const mp = new MonthlyPlan(makePlan({ btdata }));
      const request = new PaymentMethodRequest({
        paymentMethodInfo: {
          description: 'Google Pay - Visa - 4242',
          nonce: 'nonce_googlepay',
          type: 'AndroidPayCard',
          details: { cardType: 'Visa', lastFour: '4242' },
        },
        donorContactInfo: {},
        paymentProvider: PaymentProvider.GooglePay,
      });
      mp.setNewPaymentMethod(request);
      expect(mp.plan.btdata.paymentMethodType).to.equal('Google Pay');
      expect(mp.plan.btdata.cardType).to.equal('Visa');
      expect(mp.plan.btdata.last4).to.equal('4242');
    });
    test('Google Pay branch clears expirationMonth and expirationYear', () => {
      const btdata = makeBtData({
        paymentMethodType: 'creditCard',
        last4: '1234',
        cardType: 'Visa',
        expirationMonth: '12',
        expirationYear: '2025',
      });
      const mp = new MonthlyPlan(makePlan({ btdata }));
      const request = new PaymentMethodRequest({
        paymentMethodInfo: {
          description: 'Google Pay - Visa - 4242',
          nonce: 'nonce_googlepay',
          type: 'AndroidPayCard',
          details: { cardType: 'Visa', lastFour: '4242' },
        },
        donorContactInfo: {},
        paymentProvider: PaymentProvider.GooglePay,
      });
      mp.setNewPaymentMethod(request);
      expect(mp.plan.btdata.expirationMonth).to.equal(null);
      expect(mp.plan.btdata.expirationYear).to.equal(null);
    });
    test('sets cardType and last4 (from lastTwo) when switching to Apple Pay provider', () => {
      const btdata = makeBtData({
        paymentMethodType: 'Venmo',
        venmoUsername: '@donor',
        last4: null,
        cardType: null,
      });
      const mp = new MonthlyPlan(makePlan({ btdata }));
      const request = new PaymentMethodRequest({
        paymentMethodInfo: {
          description: 'Apple Pay - Visa - 42',
          nonce: 'nonce_applepay',
          type: 'ApplePayCard',
          details: { cardType: 'Visa', lastTwo: '42' },
        },
        donorContactInfo: {},
        paymentProvider: PaymentProvider.ApplePay,
      });
      mp.setNewPaymentMethod(request);
      expect(mp.plan.btdata.paymentMethodType).to.equal('Apple Pay');
      expect(mp.plan.btdata.cardType).to.equal('Visa');
      expect(mp.plan.btdata.last4).to.equal('42');
    });
    test('Apple Pay branch clears expirationMonth and expirationYear', () => {
      const btdata = makeBtData({
        paymentMethodType: 'creditCard',
        last4: '1234',
        cardType: 'Visa',
        expirationMonth: '12',
        expirationYear: '2025',
      });
      const mp = new MonthlyPlan(makePlan({ btdata }));
      const request = new PaymentMethodRequest({
        paymentMethodInfo: {
          description: 'Apple Pay - Visa - 42',
          nonce: 'nonce_applepay',
          type: 'ApplePayCard',
          details: { cardType: 'Visa', lastTwo: '42' },
        },
        donorContactInfo: {},
        paymentProvider: PaymentProvider.ApplePay,
      });
      mp.setNewPaymentMethod(request);
      expect(mp.plan.btdata.expirationMonth).to.equal(null);
      expect(mp.plan.btdata.expirationYear).to.equal(null);
    });
  });
});
