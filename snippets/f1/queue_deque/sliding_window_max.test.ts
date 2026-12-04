import { describe, expect, it } from 'vitest';
import { slidingWindowMax } from './sliding_window_max';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function brute(nums: number[], k: number): number[] {
  if (k <= 0 || k > nums.length) return [];
  const out: number[] = [];
  for (let i = 0; i + k <= nums.length; i++) out.push(Math.max(...nums.slice(i, i + k)));
  return out;
}

describe('slidingWindowMax', () => {
  it('contoh', () => {
    expect(slidingWindowMax([1, 3, -1, -3, 5, 3, 6, 7], 3)).toEqual([3, 3, 5, 5, 6, 7]);
    expect(slidingWindowMax([1], 1)).toEqual([1]);
  });
  it('edge case', () => {
    expect(slidingWindowMax([], 1)).toEqual([]);
    expect(slidingWindowMax([1, 2], 3)).toEqual([]);
    expect(slidingWindowMax([1, 2], 0)).toEqual([]);
    expect(slidingWindowMax([4, 4, 4], 2)).toEqual([4, 4]);
    expect(slidingWindowMax([5, 4, 3, 2, 1], 2)).toEqual([5, 4, 3, 2]);
    expect(slidingWindowMax([1, 2, 3, 4, 5], 5)).toEqual([5]);
    expect(slidingWindowMax([2 ** 40, -(2 ** 40), 3], 2)).toEqual([2 ** 40, 3]);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(73);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 500; t++) {
      const nums = Array.from({ length: int(0, 12) }, () => int(-6, 6));
      const k = int(0, 14);
      expect(slidingWindowMax(nums, k)).toEqual(brute(nums, k));
    }
  });
  it('input besar tidak lambat (tanpa shift)', () => {
    const nums = Array.from({ length: 200_000 }, (_, i) => (i * 7919) % 10007);
    expect(slidingWindowMax(nums, 1000)).toHaveLength(199_001);
  });
});
