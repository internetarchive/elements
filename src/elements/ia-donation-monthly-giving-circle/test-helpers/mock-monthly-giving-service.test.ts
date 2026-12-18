import { describe, expect, test } from 'vitest';

import { MonthlyPlan } from '../models/plan';
import {
  MockMonthlyGivingService,
  makePlan,
  makeReceipt,
} from './mock-monthly-giving-service.test-helpers';

describe('MockMonthlyGivingService', () => {
  test('returns the plans and receipts it was given', async () => {
    const plan = new MonthlyPlan(makePlan());
    const receipt = makeReceipt();
    const service = new MockMonthlyGivingService([plan], [receipt]);
    expect(await service.fetchPlans()).to.deep.equal([plan]);
    expect(await service.fetchReceipts()).to.deep.equal([receipt]);
  });

  test('records calls in order', async () => {
    const plan = new MonthlyPlan(makePlan());
    const service = new MockMonthlyGivingService([plan]);
    await service.fetchPlans();
    await service.cancelPlan(plan);
    expect(service.calls.map(c => c.method)).to.deep.equal([
      'fetchPlans',
      'cancelPlan',
    ]);
  });

  test('updateAmount answers with a refreshed token', async () => {
    const plan = new MonthlyPlan(makePlan({ token: 'tok_1' }));
    const service = new MockMonthlyGivingService([plan]);
    const res = await service.updateAmount({
      token: 'tok_1',
      amount: 20,
      baseAmount: 20,
      feeCovered: 0,
      coverFees: false,
    });
    expect(res.success).to.equal(true);
    const account = Object.values(res.value ?? {})[0];
    expect(account.amount).to.equal(20);
    expect(account.token).not.to.equal('tok_1');
  });

  test('updateDate nests the accounts and rotates the processor id', async () => {
    const plan = new MonthlyPlan(makePlan({ processor_id: 'proc_1' }));
    const res = await new MockMonthlyGivingService([plan]).updateDate(
      plan,
      '2024-09-01 00:00:00',
    );
    expect(res.value?.old_processor_id).to.equal('proc_1');
    expect(res.value?.new_processor_id).not.to.equal('proc_1');
    expect(res.value?.new_date).to.equal('2024-09-01 00:00:00');
    expect(Object.keys(res.value?.accounts ?? {})).to.have.length(1);
  });

  test('failWith makes mutating calls fail', async () => {
    const plan = new MonthlyPlan(makePlan());
    const service = new MockMonthlyGivingService([plan]);
    service.failWith = 'nope';
    const res = await service.cancelPlan(plan);
    expect(res).to.deep.equal({ success: false, error: 'nope' });
  });
});
