import { describe, expect, it } from 'vitest';
import { buildPrefix, rangeSum } from './prefix_sum_1d';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('prefix sum 1D', () => {
  it('contoh', () => {
    const p = buildPrefix([-2, 0, 3, -5, 2, -1]);
    expect(p).toEqual([0, -2, -2, 1, -4, -2, -3]);
    expect(rangeSum(p, 0, 2)).toBe(1);
    expect(rangeSum(p, 2, 5)).toBe(-1);
    expect(rangeSum(p, 0, 5)).toBe(-3);
  });
  it('edge case', () => {
    expect(buildPrefix([])).toEqual([0]);
    expect(rangeSum(buildPrefix([5]), 0, 0)).toBe(5);
    const big = 2 ** 40;
    expect(rangeSum(buildPrefix([big, big, -big]), 0, 2)).toBe(big);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(4);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 300; t++) {
      const nums = Array.from({ length: int(1, 10) }, () => int(-9, 9));
      const p = buildPrefix(nums);
      const left = int(0, nums.length - 1);
      const right = int(left, nums.length - 1);
      const expected = nums.slice(left, right + 1).reduce((a, b) => a + b, 0);
      expect(rangeSum(p, left, right)).toBe(expected);
    }
  });
});
