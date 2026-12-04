import { describe, expect, it } from 'vitest';
import { subarraySumEqualsK } from './subarray_sum_equals_k';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('subarraySumEqualsK', () => {
  it('contoh', () => {
    expect(subarraySumEqualsK([1, 1, 1], 2)).toBe(2);
    expect(subarraySumEqualsK([1, 2, 3], 3)).toBe(2);
  });
  it('edge case', () => {
    expect(subarraySumEqualsK([], 0)).toBe(0);
    expect(subarraySumEqualsK([5], 5)).toBe(1);
    expect(subarraySumEqualsK([0, 0, 0], 0)).toBe(6);
    expect(subarraySumEqualsK([1, -1, 0], 0)).toBe(3);
    expect(subarraySumEqualsK([-1, -1, 1], 0)).toBe(1);
    expect(subarraySumEqualsK([2 ** 40, -(2 ** 40)], 0)).toBe(1);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(6);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 400; t++) {
      const nums = Array.from({ length: int(0, 10) }, () => int(-4, 4));
      const k = int(-6, 6);
      let expected = 0;
      for (let i = 0; i < nums.length; i++) {
        let s = 0;
        for (let j = i; j < nums.length; j++) {
          s += nums[j]!;
          if (s === k) expected++;
        }
      }
      expect(subarraySumEqualsK(nums, k)).toBe(expected);
    }
  });
});
