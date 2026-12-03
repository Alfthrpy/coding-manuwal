import { describe, expect, it } from 'vitest';
import { rotateArray } from './rotate_array';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function rotated(nums: number[], k: number): number[] {
  const a = [...nums];
  rotateArray(a, k);
  return a;
}

describe('rotateArray', () => {
  it('contoh', () => {
    expect(rotated([1, 2, 3, 4, 5, 6, 7], 3)).toEqual([5, 6, 7, 1, 2, 3, 4]);
    expect(rotated([-1, -100, 3, 99], 2)).toEqual([3, 99, -1, -100]);
  });
  it('edge case', () => {
    expect(rotated([], 5)).toEqual([]);
    expect(rotated([1], 10)).toEqual([1]);
    expect(rotated([1, 2, 3], 0)).toEqual([1, 2, 3]);
    expect(rotated([1, 2, 3], 3)).toEqual([1, 2, 3]);
    expect(rotated([1, 2, 3], 4)).toEqual([3, 1, 2]);
    expect(rotated([7, 7, 7], 1)).toEqual([7, 7, 7]);
  });
  it('acak vs slicing', () => {
    const rnd = lcg(11);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 300; t++) {
      const nums = Array.from({ length: int(0, 10) }, () => int(-9, 9));
      const k = int(0, 25);
      const n = nums.length;
      const m = n === 0 ? 0 : k % n;
      const expected = m === 0 ? [...nums] : [...nums.slice(n - m), ...nums.slice(0, n - m)];
      expect(rotated(nums, k)).toEqual(expected);
    }
  });
});
