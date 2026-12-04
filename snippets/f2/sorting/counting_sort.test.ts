import { describe, expect, it } from 'vitest';
import { countingSort } from './counting_sort';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('countingSort', () => {
  it('contoh', () => {
    expect(countingSort([4, 2, 2, 8, 3, 3, 1])).toEqual([1, 2, 2, 3, 3, 4, 8]);
    expect(countingSort([0, 1, 0, 1, 0])).toEqual([0, 0, 0, 1, 1]);
  });
  it('edge case', () => {
    expect(countingSort([])).toEqual([]);
    expect(countingSort([9])).toEqual([9]);
    expect(countingSort([3, 3, 3])).toEqual([3, 3, 3]);
    expect(countingSort([1, 2, 3])).toEqual([1, 2, 3]);
    expect(countingSort([3, 2, 1])).toEqual([1, 2, 3]);
  });
  it('negatif dan offset besar', () => {
    expect(countingSort([-3, 0, -3, 2, -1])).toEqual([-3, -3, -1, 0, 2]);
    const big = 2 ** 40;
    expect(countingSort([big + 2, big, big + 1, big])).toEqual([big, big, big + 1, big + 2]);
  });
  it('input tidak diubah', () => {
    const nums = [3, 1, 2];
    countingSort(nums);
    expect(nums).toEqual([3, 1, 2]);
  });
  it('acak vs sort bawaan', () => {
    const rnd = lcg(3);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 300; t++) {
      const nums = Array.from({ length: int(0, 40) }, () => int(-15, 15));
      expect(countingSort(nums)).toEqual([...nums].sort((a, b) => a - b));
    }
  });
});
