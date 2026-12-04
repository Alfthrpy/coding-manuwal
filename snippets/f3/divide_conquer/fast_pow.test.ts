import { describe, expect, it } from 'vitest';
import { fastPow } from './fast_pow';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const close = (a: number, b: number): boolean =>
  Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));

describe('fastPow', () => {
  it('contoh', () => {
    expect(fastPow(2, 10)).toBe(1024);
    expect(close(fastPow(2.1, 3), 9.261)).toBe(true);
    expect(fastPow(2, -2)).toBe(0.25);
  });
  it('edge case', () => {
    expect(fastPow(5, 0)).toBe(1);
    expect(fastPow(0, 0)).toBe(1);
    expect(fastPow(0, 5)).toBe(0);
    expect(fastPow(1, 2 ** 31 - 1)).toBe(1);
    expect(fastPow(-1, 2 ** 31 - 1)).toBe(-1);
    expect(fastPow(-1, 2 ** 31)).toBe(1);
    expect(fastPow(-2, 3)).toBe(-8);
  });
  it('eksponen besar dan minimum', () => {
    expect(fastPow(2, -(2 ** 31))).toBe(0);
    expect(close(fastPow(1.0000001, 2 ** 20), Math.pow(1.0000001, 2 ** 20))).toBe(true);
  });
  it('basis nol dengan eksponen negatif jadi Infinity', () => {
    expect(fastPow(0, -1)).toBe(Infinity);
  });
  it('acak vs Math.pow', () => {
    const rnd = lcg(14);
    for (let t = 0; t < 500; t++) {
      const x = rnd() * 6 - 3;
      const n = Math.floor(rnd() * 25) - 12;
      expect(close(fastPow(x, n), Math.pow(x, n))).toBe(true);
    }
  });
});
