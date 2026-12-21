import type { MonthlyPlan } from './plan';

export type APlanUpdate = {
  plan?: MonthlyPlan;
  donationId?: string;
  status: 'success' | 'fail';
  action:
    | 'receiptSent'
    | 'cancel'
    | 'amountUpdate'
    | 'dateUpdate'
    | 'paymentMethodUpdate';
  message: string;
};
