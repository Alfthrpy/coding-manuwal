import { describe, expect, it } from 'vitest';
import { prevSmaller } from './prev_smaller';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function brute(nums: number[]): number[] {
  return nums.map((x, i) => {
    let j = i - 1;
    while (j >= 0 && nums[j]! >= x) j--;
    return j;
  });
}

describe('prevSmaller', () => {
  it('contoh', () => {
    expect(prevSmaller([3, 7, 8, 4])).toEqual([-1, 0, 1, 0]);
    expect(prevSmaller([2, 1, 5, 6, 2, 3])).toEqual([-1, -1, 1, 2, 1, 4]);
  });
  it('edge case', () => {
    expect(prevSmaller([])).toEqual([]);
    expect(prevSmaller([5])).toEqual([-1]);
    expect(prevSmaller([2, 2, 2])).toEqual([-1, -1, -1]);
    expect(prevSmaller([1, 2, 3])).toEqual([-1, 0, 1]);
    expect(prevSmaller([3, 2, 1])).toEqual([-1, -1, -1]);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(52);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 500; t++) {
      const nums = Array.from({ length: int(0, 10) }, () => int(-5, 5));
      expect(prevSmaller(nums)).toEqual(brute(nums));
    }
  });
});
