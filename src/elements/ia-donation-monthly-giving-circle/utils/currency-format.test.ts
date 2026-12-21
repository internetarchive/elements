import { describe, expect, test } from 'vitest';

import { currencyToSymbol, formatCurrency } from './currency-format';

describe('formatCurrency', () => {
  test('formats USD by default', () => {
    expect(formatCurrency(10)).to.equal('$10.00');
  });

  test('formats fractional amounts to 2 decimal places', () => {
    expect(formatCurrency(7.5)).to.equal('$7.50');
  });

  test('formats zero', () => {
    expect(formatCurrency(0)).to.equal('$0.00');
  });

  test('formats negative amounts', () => {
    expect(formatCurrency(-5)).to.equal('-$5.00');
  });

  test('formats EUR currency', () => {
    expect(formatCurrency(25, 'EUR')).to.equal('€25.00');
  });

  test('formats GBP currency', () => {
    expect(formatCurrency(25, 'GBP')).to.equal('£25.00');
  });

  test('returns "Invalid amount" for NaN and infinities', () => {
    expect(formatCurrency(NaN)).to.equal('Invalid amount');
    expect(formatCurrency(Infinity)).to.equal('Invalid amount');
    expect(formatCurrency(-Infinity)).to.equal('Invalid amount');
  });

  test('rounds to 2 decimal places', () => {
    expect(formatCurrency(10.999)).to.equal('$11.00');
    expect(formatCurrency(10.001)).to.equal('$10.00');
  });
});

describe('currencyToSymbol', () => {
  test('maps USD to $', () => {
    expect(currencyToSymbol.USD).to.equal('$');
  });
});
