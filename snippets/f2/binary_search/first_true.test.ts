import { describe, expect, it } from 'vitest';
import { firstTrue } from './first_true';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('firstTrue', () => {
  it('contoh', () => {
    expect(firstTrue(0, 10, (x) => x >= 7)).toBe(7);
    expect(firstTrue(0, 10, (x) => x * x >= 50)).toBe(8);
  });
  it('edge case', () => {
    expect(firstTrue(0, 0, () => true)).toBe(0);
    expect(firstTrue(0, 5, () => true)).toBe(0);
    expect(firstTrue(0, 5, () => false)).toBe(5);
    expect(firstTrue(3, 4, () => true)).toBe(3);
    expect(firstTrue(3, 4, () => false)).toBe(4);
  });
  it('negatif dan rentang besar (> 2^31)', () => {
    expect(firstTrue(-100, 100, (x) => x >= -7)).toBe(-7);
    const big = 2 ** 45;
    const cut = Math.floor(big / 3);
    expect(firstTrue(0, big, (x) => x >= cut)).toBe(cut);
  });
  it('jumlah panggilan logaritmik', () => {
    let calls = 0;
    const r = firstTrue(0, 1_000_000, (x) => {
      calls++;
      return x >= 123_456;
    });
    expect(r).toBe(123_456);
    expect(calls).toBeLessThanOrEqual(21);
  });
  it('acak vs hitung langsung', () => {
    const rnd = lcg(2);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 500; t++) {
      const lo = int(-10, 10);
      const hi = lo + int(0, 20);
      const cut = int(lo - 2, hi + 2);
      expect(firstTrue(lo, hi, (x) => x >= cut)).toBe(Math.min(Math.max(cut, lo), hi));
    }
  });
});
