import { describe, expect, it } from 'vitest';
import { maxSubarrayDc } from './max_subarray_dc';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function brute(nums: number[]): number {
  let best = -Infinity;
  for (let i = 0; i < nums.length; i++) {
    let sum = 0;
    for (let j = i; j < nums.length; j++) {
      sum += nums[j]!;
      best = Math.max(best, sum);
    }
  }
  return best;
}

describe('maxSubarrayDc', () => {
  it('contoh', () => {
    expect(maxSubarrayDc([-2, 1, -3, 4, -1, 2, 1, -5, 4])).toBe(6);
    expect(maxSubarrayDc([5, 4, -1, 7, 8])).toBe(23);
  });
  it('edge case', () => {
    expect(maxSubarrayDc([])).toBe(0);
    expect(maxSubarrayDc([1])).toBe(1);
    expect(maxSubarrayDc([-1])).toBe(-1);
    expect(maxSubarrayDc([-3, -1, -2])).toBe(-1);
    expect(maxSubarrayDc([0, 0, 0])).toBe(0);
    expect(maxSubarrayDc([2, -1, 2])).toBe(3);
  });
  it('nilai besar (> 2^31)', () => {
    const big = 2 ** 40;
    expect(maxSubarrayDc([big, -1, big])).toBe(2 * big - 1);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(23);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 500; t++) {
      const nums = Array.from({ length: int(1, 14) }, () => int(-9, 9));
      expect(maxSubarrayDc(nums)).toBe(brute(nums));
    }
  });
});
