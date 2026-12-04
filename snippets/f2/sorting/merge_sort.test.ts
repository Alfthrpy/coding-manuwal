import { describe, expect, it } from 'vitest';
import { mergeSort } from './merge_sort';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('mergeSort', () => {
  it('contoh', () => {
    expect(mergeSort([5, 2, 3, 1])).toEqual([1, 2, 3, 5]);
    expect(mergeSort([5, 1, 1, 2, 0, 0])).toEqual([0, 0, 1, 1, 2, 5]);
  });
  it('edge case', () => {
    expect(mergeSort([])).toEqual([]);
    expect(mergeSort([7])).toEqual([7]);
    expect(mergeSort([2, 2, 2])).toEqual([2, 2, 2]);
    expect(mergeSort([1, 2, 3, 4])).toEqual([1, 2, 3, 4]);
    expect(mergeSort([4, 3, 2, 1])).toEqual([1, 2, 3, 4]);
  });
  it('negatif dan nilai besar (> 2^31)', () => {
    expect(mergeSort([-1, -5, 0, 3, -2])).toEqual([-5, -2, -1, 0, 3]);
    const big = 2 ** 40;
    expect(mergeSort([big, -big, 0, big - 1])).toEqual([-big, 0, big - 1, big]);
  });
  it('input tidak diubah', () => {
    const nums = [3, 1, 2];
    mergeSort(nums);
    expect(nums).toEqual([3, 1, 2]);
  });
  it('acak vs sort bawaan', () => {
    const rnd = lcg(11);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 300; t++) {
      const nums = Array.from({ length: int(0, 30) }, () => int(-20, 20));
      expect(mergeSort(nums)).toEqual([...nums].sort((a, b) => a - b));
    }
  });
});
