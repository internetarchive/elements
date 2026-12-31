import { describe, it, expect } from 'vitest';
import { DateParser } from './date';

describe('DateParser', () => {
  it('can parse date-only strings', async () => {
    const parser = new DateParser();
    const response = parser.parseValue('2020-06-20');
    const response2 = parser.parseValue('06/20/2020');
    const expected = new Date(2020, 5, 20);
    expect(response?.getTime()).toBe(expected.getTime());
    expect(response2?.getTime()).toBe(expected.getTime());
  });

  it('can parse date-time strings', async () => {
    const parser = new DateParser();
    const response = parser.parseValue('2020-06-20 3:46:23');
    const response2 = parser.parseValue('2020-06-20 03:46:23');
    const expected = new Date(2020, 5, 20, 3, 46, 23);
    expect(response?.getTime()).toBe(expected.getTime());
    expect(response2?.getTime()).toBe(expected.getTime());
  });

  it('can parse date-time strings different string test', async () => {
    const parser = new DateParser();
    const response = parser.parseValue('2020-09-20 05:12:38');
    const expected = new Date(2020, 8, 20, 5, 12, 38);
    expect(response?.getTime()).toBe(expected.getTime());
  });

  it('can parse ISO8601 strings without time zones', async () => {
    const parser = new DateParser();
    const response = parser.parseValue('2020-06-20T13:37:15');
    const expected = new Date(2020, 5, 20, 13, 37, 15);
    expect(response?.getTime()).toBe(expected.getTime());
  });

  it('can parse ISO8601 strings with explicit time zones', async () => {
    const parser = new DateParser();
    const response = parser.parseValue('2020-06-20T13:37:15Z');
    const response2 = parser.parseValue('2020-06-20T13:37:15-00:00');
    const response3 = parser.parseValue('2020-06-20T13:37:15+00:00');
    // These date formats must be parsed with respect to UTC
    const expected = new Date(Date.UTC(2020, 5, 20, 13, 37, 15));
    expect(response?.getTime()).toBe(expected.getTime());
    expect(response2?.getTime()).toBe(expected.getTime());
    expect(response3?.getTime()).toBe(expected.getTime());
  });

  it('can parse "c.a. yyyy" formatted dates', async () => {
    const parser = new DateParser();
    const response = parser.parseValue('c.a. 2020');
    const expected = new Date(2020, 0, 1);
    expect(response?.getTime()).toBe(expected.getTime());
  });

  it('can parse "ca yyyy" formatted dates', async () => {
    const parser = new DateParser();
    const response = parser.parseValue('ca 2020');
    const expected = new Date(2020, 0, 1);
    expect(response?.getTime()).toBe(expected.getTime());
  });

  it('can parse "[yyyy]" formatted dates', async () => {
    const parser = new DateParser();
    const response = parser.parseValue('[2020]');
    const expected = new Date(2020, 0, 1);
    expect(response?.getTime()).toBe(expected.getTime());
  });

  it('can parse a compact YYYYMMDDHHMMSS timestamp', async () => {
    const parser = new DateParser();
    const response = parser.parseValue('20101106063500');
    // compact timestamps are interpreted as local time
    const expected = new Date(2010, 10, 6, 6, 35, 0, 0);
    expect(response?.getTime()).toBe(expected.getTime());
  });

  it('can parse a compact YYYYMMDD date', async () => {
    const parser = new DateParser();
    const response = parser.parseValue('20101106');
    const expected = new Date(2010, 10, 6, 0, 0, 0, 0);
    expect(response?.getTime()).toBe(expected.getTime());
  });

  it('returns undefined for an out-of-range compact date', async () => {
    const parser = new DateParser();
    expect(parser.parseValue('20101332')).toBeUndefined();
  });

  it('returns undefined if it is a bad date', async () => {
    const parser = new DateParser();
    const response = parser.parseValue('absjkdvfnskj');
    expect(response).toBeUndefined();
  });

  it('returns undefined if passed a non-string value', async () => {
    const parser = new DateParser();
    const response = parser.parseValue(123);
    expect(response).toBeUndefined();
  });
});
