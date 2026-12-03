import { describe, expect, it } from 'vitest';
import { twoSum } from './two_sum';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('twoSum', () => {
  it('contoh', () => {
    expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1]);
    expect(twoSum([3, 2, 4], 6)).toEqual([1, 2]);
    expect(twoSum([3, 3], 6)).toEqual([0, 1]);
  });
  it('edge case', () => {
    expect(twoSum([], 0)).toBeNull();
    expect(twoSum([5], 10)).toBeNull();
    expect(twoSum([-3, 4, 3, 90], 0)).toEqual([0, 2]);
    const big = 2 ** 40;
    expect(twoSum([big, 1, -big], 0)).toEqual([0, 2]);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(21);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 500; t++) {
      const nums = Array.from({ length: int(0, 9) }, () => int(-8, 8));
      const target = int(-16, 16);
      let exists = false;
      for (let i = 0; i < nums.length; i++)
        for (let j = i + 1; j < nums.length; j++) if (nums[i]! + nums[j]! === target) exists = true;
      const got = twoSum(nums, target);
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
