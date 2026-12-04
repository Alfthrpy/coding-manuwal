import { describe, expect, it } from 'vitest';
import { quickSort } from './quick_sort';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const sortedCopy = (nums: number[]): number[] => {
  const out = nums.slice();
  quickSort(out);
  return out;
};

describe('quickSort', () => {
  it('contoh', () => {
    expect(sortedCopy([5, 2, 3, 1])).toEqual([1, 2, 3, 5]);
    expect(sortedCopy([3, 3, 1, 2, 3])).toEqual([1, 2, 3, 3, 3]);
  });
  it('edge case', () => {
    expect(sortedCopy([])).toEqual([]);
    expect(sortedCopy([7])).toEqual([7]);
    expect(sortedCopy([2, 2, 2, 2])).toEqual([2, 2, 2, 2]);
    const asc = Array.from({ length: 50 }, (_, i) => i);
    expect(sortedCopy(asc)).toEqual(asc);
    expect(sortedCopy(asc.slice().reverse())).toEqual(asc);
  });
  it('negatif dan nilai besar (> 2^31)', () => {
    expect(sortedCopy([-1, -5, 0, 3, -2])).toEqual([-5, -2, -1, 0, 3]);
    const big = 2 ** 40;
    expect(sortedCopy([big, -big, 0])).toEqual([-big, 0, big]);
  });
  it('banyak duplikat tetap cepat', () => {
    const nums = Array.from({ length: 40000 }, (_, i) => (i % 2) + 1);
    expect(sortedCopy(nums)).toEqual(nums.slice().sort((a, b) => a - b));
  });
  it('acak vs sort bawaan', () => {
    const rnd = lcg(5);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 300; t++) {
      const nums = Array.from({ length: int(0, 40) }, () => int(-10, 10));
      expect(sortedCopy(nums)).toEqual(nums.slice().sort((a, b) => a - b));
    }
  });
});
