import { describe, expect, it } from 'vitest';
import { countInversions } from './count_inversions';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function brute(nums: number[]): number {
  let c = 0;
  for (let i = 0; i < nums.length; i++)
    for (let j = i + 1; j < nums.length; j++) if (nums[i]! > nums[j]!) c++;
  return c;
}

describe('countInversions', () => {
  it('contoh', () => {
    expect(countInversions([2, 4, 1, 3, 5])).toBe(3);
    expect(countInversions([5, 4, 3, 2, 1])).toBe(10);
    expect(countInversions([1, 1, 1, 2, 2])).toBe(0);
  });
  it('edge case', () => {
    expect(countInversions([])).toBe(0);
    expect(countInversions([9])).toBe(0);
    expect(countInversions([1, 2, 3, 4])).toBe(0);
    expect(countInversions([2, 1])).toBe(1);
    expect(countInversions([3, 3])).toBe(0);
  });
  it('negatif dan nilai besar (> 2^31)', () => {
    expect(countInversions([0, -1, -2])).toBe(3);
    const big = 2 ** 40;
    expect(countInversions([big, -big, big - 1])).toBe(2);
  });
  it('terbalik, n besar', () => {
    const n = 3000;
    const nums = Array.from({ length: n }, (_, i) => n - i);
    expect(countInversions(nums)).toBe((n * (n - 1)) / 2);
  });
  it('input tidak diubah', () => {
    const nums = [3, 1, 2];
    countInversions(nums);
    expect(nums).toEqual([3, 1, 2]);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(21);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 400; t++) {
      const nums = Array.from({ length: int(0, 14) }, () => int(-6, 6));
      expect(countInversions(nums)).toBe(brute(nums));
    }
  });
});
