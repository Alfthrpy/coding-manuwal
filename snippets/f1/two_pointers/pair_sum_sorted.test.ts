import { describe, expect, it } from 'vitest';
import { pairSumSorted } from './pair_sum_sorted';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('pairSumSorted', () => {
  it('contoh', () => {
    expect(pairSumSorted([2, 7, 11, 15], 9)).toEqual([0, 1]);
    expect(pairSumSorted([2, 3, 4], 6)).toEqual([0, 2]);
  });
  it('edge case', () => {
    expect(pairSumSorted([], 0)).toBeNull();
    expect(pairSumSorted([5], 5)).toBeNull();
    expect(pairSumSorted([3, 3], 6)).toEqual([0, 1]);
    expect(pairSumSorted([1, 2, 3], 100)).toBeNull();
  });
  it('negatif dan nilai besar', () => {
    expect(pairSumSorted([-10, -3, 0, 4, 9], -13)).toEqual([0, 1]);
    const big = 2 ** 40;
    expect(pairSumSorted([-big, 1, big], 0)).toEqual([0, 2]);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(7);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 500; t++) {
      const nums = Array.from({ length: int(0, 9) }, () => int(-8, 8)).sort((a, b) => a - b);
      const target = int(-16, 16);
      let exists = false;
      for (let i = 0; i < nums.length; i++)
        for (let j = i + 1; j < nums.length; j++) if (nums[i]! + nums[j]! === target) exists = true;
      const got = pairSumSorted(nums, target);
      if (exists) {
        expect(got).not.toBeNull();
        const [i, j] = got!;
        expect(i).toBeLessThan(j);
        expect(nums[i]! + nums[j]!).toBe(target);
      } else {
        expect(got).toBeNull();
      }
    }
  });
});
