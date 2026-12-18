import { describe, expect, test } from 'vitest';

import { MockStorage } from '../test-helpers/mock-storage.test-helpers';
import {
  VENMO_MGC_PENDING_EXPIRY_MS,
  VENMO_MGC_PENDING_KEY_PREFIX,
  VenmoPendingStorage,
} from './venmo-pending-storage';

const PLAN_ID = 'plan-token-abc123';
const KEY = `${VENMO_MGC_PENDING_KEY_PREFIX}${PLAN_ID}`;

describe('VenmoPendingStorage', () => {
  test('keeps the storage key prefix stable', () => {
    expect(VENMO_MGC_PENDING_KEY_PREFIX).to.equal('venmo_mgc_pending_');
    expect(VENMO_MGC_PENDING_EXPIRY_MS).to.equal(60 * 60 * 1000);
  });

  test('uses an injected storage', () => {
    const mock = new MockStorage();
    new VenmoPendingStorage(mock).setPending(PLAN_ID);
    expect(mock.getItem(KEY)).not.to.equal(null);
  });

  describe('setPending', () => {
    test('writes JSON with planId and a recent timestamp', () => {
      const mock = new MockStorage();
      const before = Date.now();
      new VenmoPendingStorage(mock).setPending(PLAN_ID);
      const after = Date.now();

      const parsed = JSON.parse(mock.getItem(KEY) as string);
      expect(parsed.planId).to.equal(PLAN_ID);
      expect(parsed.timestamp).to.be.at.least(before);
      expect(parsed.timestamp).to.be.at.most(after);
    });

    test('does not throw when setItem throws', () => {
      const mock = new MockStorage();
      mock.setItem = () => {
        throw new Error('storage full');
      };
      const storage = new VenmoPendingStorage(mock);
      expect(() => storage.setPending(PLAN_ID)).not.to.throw();
    });
  });

  describe('getPending', () => {
    test('returns the state when the key exists and is fresh', () => {
      const storage = new VenmoPendingStorage(new MockStorage());
      storage.setPending(PLAN_ID);
      expect(storage.getPending(PLAN_ID)?.planId).to.equal(PLAN_ID);
    });

    test('returns null when the key is absent', () => {
      const storage = new VenmoPendingStorage(new MockStorage());
      expect(storage.getPending(PLAN_ID)).to.equal(null);
    });

    test('returns null and clears the key when expired', () => {
      const mock = new MockStorage();
      mock.setItem(
        KEY,
        JSON.stringify({
          planId: PLAN_ID,
          timestamp: Date.now() - VENMO_MGC_PENDING_EXPIRY_MS - 1000,
        }),
      );
      expect(new VenmoPendingStorage(mock).getPending(PLAN_ID)).to.equal(null);
      expect(mock.getItem(KEY)).to.equal(null);
    });

    test('returns null and clears the key on malformed JSON', () => {
      const mock = new MockStorage();
      mock.setItem(KEY, 'not-valid-json{{{');
      expect(new VenmoPendingStorage(mock).getPending(PLAN_ID)).to.equal(null);
      expect(mock.getItem(KEY)).to.equal(null);
    });

    test('returns null when getItem throws', () => {
      const mock = new MockStorage();
      mock.getItem = () => {
        throw new Error('storage unavailable');
      };
      expect(new VenmoPendingStorage(mock).getPending(PLAN_ID)).to.equal(null);
    });
  });

  describe('clearPending', () => {
    test('removes the key from storage', () => {
      const mock = new MockStorage();
      const storage = new VenmoPendingStorage(mock);
      storage.setPending(PLAN_ID);
      storage.clearPending(PLAN_ID);
      expect(mock.getItem(KEY)).to.equal(null);
    });

    test('does not throw when the key does not exist', () => {
      const storage = new VenmoPendingStorage(new MockStorage());
      expect(() => storage.clearPending(PLAN_ID)).not.to.throw();
    });

    test('does not throw when removeItem throws', () => {
      const mock = new MockStorage();
      mock.removeItem = () => {
        throw new Error('storage error');
      };
      const storage = new VenmoPendingStorage(mock);
      expect(() => storage.clearPending(PLAN_ID)).not.to.throw();
    });
  });
});
