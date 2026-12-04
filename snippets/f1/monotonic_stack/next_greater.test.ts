import { describe, expect, it } from 'vitest';
import { nextGreater } from './next_greater';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function brute(nums: number[]): number[] {
  return nums.map((x, i) => nums.slice(i + 1).find((y) => y > x) ?? -1);
}

describe('nextGreater', () => {
  it('contoh', () => {
    expect(nextGreater([2, 1, 2, 4, 3])).toEqual([4, 2, 4, -1, -1]);
    expect(nextGreater([1, 3, 4, 2])).toEqual([3, 4, -1, -1]);
  });
  it('edge case', () => {
    expect(nextGreater([])).toEqual([]);
    expect(nextGreater([7])).toEqual([-1]);
    expect(nextGreater([3, 3, 3])).toEqual([-1, -1, -1]);
    expect(nextGreater([1, 2, 3, 4])).toEqual([2, 3, 4, -1]);
    expect(nextGreater([4, 3, 2, 1])).toEqual([-1, -1, -1, -1]);
    expect(nextGreater([2 ** 40, 2 ** 40 + 1])).toEqual([2 ** 40 + 1, -1]);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(51);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 500; t++) {
      const nums = Array.from({ length: int(0, 10) }, () => int(-5, 5));
      expect(nextGreater(nums)).toEqual(brute(nums));
    }
  });
});
