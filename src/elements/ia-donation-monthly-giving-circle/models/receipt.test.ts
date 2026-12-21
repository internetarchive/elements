import { describe, expect, test } from 'vitest';

import { makeReceipt } from '../test-helpers/mock-monthly-giving-service.test-helpers';
import { Receipt, type AReceipt } from './receipt';

describe('Receipt', () => {
  test('keeps the receipt object it was given', () => {
    const data: AReceipt = {
      currency: 'USD',
      net_amount: 9,
      total_amount: 10,
      fee_amount: 1,
      fee_covered: true,
      receive_date: new Date(),
      date: '2024-01-01',
      isTest: false,
      token: 'tok_1',
    };
    expect(new Receipt(data).receipt).to.equal(data);
  });

  test('formats the amount as currency', () => {
    expect(makeReceipt({ total_amount: 10 }).amount).to.equal('$10.00');
    expect(makeReceipt({ total_amount: 7.5 }).amount).to.equal('$7.50');
  });

  test('returns isTest from the receipt', () => {
    expect(makeReceipt({ isTest: true }).isTest).to.equal(true);
  });

  test('isTest defaults to false when undefined', () => {
    const r = makeReceipt();
    (r.receipt as Partial<AReceipt>).isTest = undefined;
    expect(r.isTest).to.equal(false);
  });

  test('returns the token as the id', () => {
    expect(makeReceipt({ token: 'my-token' }).id).to.equal('my-token');
  });

  test('id falls back to "no token found"', () => {
    const r = makeReceipt();
    (r.receipt as Partial<AReceipt>).token = undefined;
    expect(r.id).to.equal('no token found');
  });

  test('returns the date string', () => {
    expect(makeReceipt({ date: '2024-12-25' }).date).to.equal('2024-12-25');
  });

  test('date falls back to "no date found"', () => {
    const r = makeReceipt();
    (r.receipt as Partial<AReceipt>).date = undefined;
    expect(r.date).to.equal('no date found');
  });
});
