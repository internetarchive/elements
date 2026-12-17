import type { DonorContactInfo } from '../ia-donation-form/models/donor-contact-info';
import type { PaymentProvider } from '../ia-donation-form/models/payment-provider';
import type { IARestResponse } from './models/ia-rest-response';
import type { MonthlyPlan } from './models/plan';
import type { Receipt } from './models/receipt';
import type {
  AccountsMap,
  CancelResponse,
  DateUpdateResponse,
} from './models/wire-types';

/** Manages monthly donation plans and receipts. The host implements it. */
export interface MonthlyGivingServiceInterface {
  /** Retrieves the user's active monthly donation plans. */
  fetchPlans(): Promise<MonthlyPlan[]>;

  /** Fetches the user's donation receipt history. */
  fetchReceipts(): Promise<Receipt[]>;

  /**
   * Sends a specific donation receipt to the user.
   * @param receipt - The receipt to send
   * @param primaryToken - Token identifying the user
   */
  sendReceipt(
    receipt: Receipt,
    primaryToken: string,
  ): Promise<IARestResponse<void>>;

  /**
   * Cancels a specific monthly donation plan.
   * @param plan - The monthly plan to cancel
   */
  cancelPlan(plan: MonthlyPlan): Promise<IARestResponse<CancelResponse>>;

  /**
   * Updates the donation amount and fee coverage of an existing subscription.
   * Resolves to the updated account, carrying a fresh token.
   */
  updateAmount({
    token,
    amount,
    baseAmount,
    feeCovered,
    coverFees,
  }: {
    /** Subscription token */
    token: string;
    /** New total donation amount */
    amount: number;
    /** New base donation amount */
    baseAmount: number;
    /** Amount of fees covered */
    feeCovered: number;
    /** Whether fees should be covered */
    coverFees: boolean;
  }): Promise<IARestResponse<AccountsMap>>;

  /**
   * Moves an existing subscription's charge date. Braintree can't edit a
   * billing date, so the subscription is cancelled and recreated: the
   * processor id rotates and the response nests the new account.
   * @param plan - The plan to reschedule
   * @param newDate - The new charge date
   */
  updateDate(
    plan: MonthlyPlan,
    newDate: string,
  ): Promise<IARestResponse<DateUpdateResponse>>;

  /**
   * Replaces the payment method backing an existing subscription.
   * Resolves to the updated account, carrying a fresh token.
   * @param paymentInfo - The plan, donor contact info, and payment provider
   * @param newPaymentMethodNonce - Braintree nonce for the new method
   */
  updatePaymentMethod(
    paymentInfo: {
      plan: MonthlyPlan;
      donorContactInfo?: DonorContactInfo;
      paymentProvider?: PaymentProvider;
    },
    newPaymentMethodNonce: string,
  ): Promise<IARestResponse<AccountsMap>>;
}
