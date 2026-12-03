import { describe, expect, it } from 'vitest';
import { fixedWindowMaxSum } from './fixed_window_max_sum';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('fixedWindowMaxSum', () => {
  it('contoh', () => {
    expect(fixedWindowMaxSum([1, 12, -5, -6, 50, 3], 4)).toBe(51);
    expect(fixedWindowMaxSum([2, 1, 5, 1, 3, 2], 3)).toBe(9);
  });
  it('edge case', () => {
    expect(fixedWindowMaxSum([], 1)).toBeNull();
    expect(fixedWindowMaxSum([5], 1)).toBe(5);
    expect(fixedWindowMaxSum([1, 2, 3], 3)).toBe(6);
    expect(fixedWindowMaxSum([1, 2, 3], 4)).toBeNull();
    expect(fixedWindowMaxSum([1, 2, 3], 0)).toBeNull();
    expect(fixedWindowMaxSum([-3, -1, -2], 2)).toBe(-3);
    const big = 2 ** 40;
    expect(fixedWindowMaxSum([big, big, -big], 2)).toBe(2 * big);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(41);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 400; t++) {
      const nums = Array.from({ length: int(0, 10) }, () => int(-9, 9));
      const k = int(0, 12);
      const got = fixedWindowMaxSum(nums, k);
      if (k <= 0 || k > nums.length) expect(got).toBeNull();
      else {
        let best = -Infinity;
        for (let i = 0; i + k <= nums.length; i++)
          best = Math.max(
            best,
            nums.slice(i, i + k).reduce((a, b) => a + b, 0),
          );
        expect(got).toBe(best);
      }
    }
  });
});
