import type { DonorContactInfo } from '../../ia-donation-form/models/donor-contact-info';
import type { PaymentProvider } from '../../ia-donation-form/models/payment-provider';
import type { IARestResponse } from '../models/ia-rest-response';
import { MonthlyPlan, type BtData, type Plan } from '../models/plan';
import { Receipt, type AReceipt } from '../models/receipt';
import type {
  AccountsMap,
  CancelResponse,
  DateUpdateResponse,
} from '../models/wire-types';
import type { MonthlyGivingServiceInterface } from '../monthly-giving-service-interface';

export function makeBtData(overrides: Partial<BtData> = {}): BtData {
  return {
    billingDayOfMonth: 15,
    nextBillingDate: {
      date: '2024-08-15 00:00:00',
      timezone_type: 3,
      timezone: 'UTC',
    },
    lastBillingDate: {
      date: '2024-07-15 00:00:00',
      timezone_type: 3,
      timezone: 'UTC',
    },
    status: 'Active',
    paymentMethodType: 'CreditCard',
    last4: '1234',
    cardType: 'Visa',
    expirationMonth: '12',
    expirationYear: '2026',
    ...overrides,
  };
}

export function makePlan(overrides: Partial<Plan> = {}): Plan {
  return {
    token: 'tok_plan_1',
    amount: 5,
    currency: 'USD',
    start_date: '2024-07-01 00:00:00',
    is_test: false,
    btdata: makeBtData(),
    ...overrides,
  };
}

export function makeReceipt(overrides: Partial<AReceipt> = {}): Receipt {
  return new Receipt({
    currency: 'USD',
    net_amount: 9.5,
    total_amount: 10,
    fee_amount: 0.5,
    fee_covered: true,
    receive_date: new Date('2024-06-15'),
    date: '2024-06-15',
    isTest: false,
    token: 'tok_abc123',
    ...overrides,
  });
}

type Call = { method: string; args: unknown[] };

/**
 * A `MonthlyGivingServiceInterface` that answers from the plans and receipts
 * it is given and records every call. Set `failWith` to make every mutating
 * call answer with that error.
 */
export class MockMonthlyGivingService implements MonthlyGivingServiceInterface {
  calls: Call[] = [];

  failWith?: string;

  plans: MonthlyPlan[];

  receipts: Receipt[];

  constructor(
    plans: MonthlyPlan[] = [new MonthlyPlan(makePlan())],
    receipts: Receipt[] = [makeReceipt()],
  ) {
    this.plans = plans;
    this.receipts = receipts;
  }

  async fetchPlans(): Promise<MonthlyPlan[]> {
    this.calls.push({ method: 'fetchPlans', args: [] });
    return this.plans;
  }

  async fetchReceipts(): Promise<Receipt[]> {
    this.calls.push({ method: 'fetchReceipts', args: [] });
    return this.receipts;
  }

  async sendReceipt(
    receipt: Receipt,
    primaryToken: string,
  ): Promise<IARestResponse<void>> {
    this.calls.push({ method: 'sendReceipt', args: [receipt, primaryToken] });
    return this.respond(undefined);
  }

  async cancelPlan(plan: MonthlyPlan): Promise<IARestResponse<CancelResponse>> {
    this.calls.push({ method: 'cancelPlan', args: [plan] });
    return this.respond({ cancelled: true, subscription_id: plan.id });
  }

  async updateAmount(params: {
    token: string;
    amount: number;
    baseAmount: number;
    feeCovered: number;
    coverFees: boolean;
  }): Promise<IARestResponse<AccountsMap>> {
    this.calls.push({ method: 'updateAmount', args: [params] });
    const plan = this.plans.find(p => p.id === params.token);
    return this.respond(
      plan ? this.accountsFor(plan, { amount: params.amount }) : {},
    );
  }

  async updateDate(
    plan: MonthlyPlan,
    newDate: string,
  ): Promise<IARestResponse<DateUpdateResponse>> {
    this.calls.push({ method: 'updateDate', args: [plan, newDate] });
    return this.respond({
      old_processor_id: plan.plan.processor_id ?? '',
      new_processor_id: `${plan.plan.processor_id ?? 'proc'}_new`,
      new_date: newDate,
      accounts: this.accountsFor(plan, {}),
    });
  }

  async updatePaymentMethod(
    paymentInfo: {
      plan: MonthlyPlan;
      donorContactInfo?: DonorContactInfo;
      paymentProvider?: PaymentProvider;
    },
    newPaymentMethodNonce: string,
  ): Promise<IARestResponse<AccountsMap>> {
    this.calls.push({
      method: 'updatePaymentMethod',
      args: [paymentInfo, newPaymentMethodNonce],
    });
    return this.respond(this.accountsFor(paymentInfo.plan, {}));
  }

  private accountsFor(plan: MonthlyPlan, changes: Partial<Plan>): AccountsMap {
    return {
      recur_1: {
        ...plan.plan,
        ...changes,
        token: `${plan.id}_refreshed`,
      },
    };
  }

  private respond<T>(value: T): IARestResponse<T> {
    if (this.failWith) return { success: false, error: this.failWith };
    return { success: true, value };
  }
}
