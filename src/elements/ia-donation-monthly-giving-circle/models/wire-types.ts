import type { BtData, Plan } from './plan';

/**
 * btdata as petabox actually sends it. It assembles btdata per payment type
 * and omits the keys that don't apply (a PayPal account carries paypalEmail
 * and no card fields at all), whereas `BtData` declares the four card fields
 * as required but nullable. Consumers must treat them as possibly absent and
 * normalize before storing on a `Plan`.
 */
export type WireBtData = Omit<
  BtData,
  'last4' | 'cardType' | 'expirationMonth' | 'expirationYear'
> &
  Partial<
    Pick<BtData, 'last4' | 'cardType' | 'expirationMonth' | 'expirationYear'>
  >;

/** A plan as petabox returns it, with the wire's looser btdata. */
export type WireAccount = Omit<Plan, 'btdata'> & { btdata: WireBtData };

/**
 * petabox's accounts map, as returned by getAccounts and by every edit that
 * mutates a plan. Keyed by CiviCRM contribution_recur id, NOT processor_id.
 * Nothing here reads the key.
 *
 * Every account carries a freshly signed `token` that embeds the plan's
 * current pid, amount, and paymentMethodToken, so the token an edit returns
 * always differs from the one sent and must be persisted onto the plan.
 *
 * On an edit, petabox scopes the map to the plan being edited: one entry.
 */
export type AccountsMap = Record<string, WireAccount>;

/**
 * updateSubscriptionDate is the one operation that nests its accounts map:
 * it cancels the old Braintree subscription and creates a new one, so it also
 * reports the processor id rotation at the top level.
 */
export type DateUpdateResponse = {
  old_processor_id: string;
  new_processor_id: string;
  new_date: string;
  accounts: AccountsMap;
};

/**
 * cancelSubscription reports the outcome and the subscription it acted on
 * instead of an accounts map. The cancelled recur drops out of the
 * active-account lookup, so there is no fresh token to persist.
 *
 * `cancelled` is redundant with the envelope's `success`: every path that
 * reports `cancelled: false` also carries an error message. Trust `success`.
 */
export type CancelResponse = {
  cancelled: boolean;
  subscription_id: string;
};
