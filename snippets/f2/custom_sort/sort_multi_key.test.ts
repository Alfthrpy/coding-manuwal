import { describe, expect, it } from 'vitest';
import { sortMultiKey } from './sort_multi_key';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('sortMultiKey', () => {
  it('contoh', () => {
    expect(sortMultiKey([1, 1, 2, 2, 2, 3])).toEqual([3, 1, 1, 2, 2, 2]);
    expect(sortMultiKey([2, 3, 1, 3, 2])).toEqual([1, 3, 3, 2, 2]);
    expect(sortMultiKey([-1, 1, -6, 4, 5, -6, 1, 4, 1])).toEqual([5, -1, 4, 4, -6, -6, 1, 1, 1]);
  });
  it('edge case', () => {
    expect(sortMultiKey([])).toEqual([]);
    expect(sortMultiKey([7])).toEqual([7]);
    expect(sortMultiKey([4, 4, 4])).toEqual([4, 4, 4]);
    expect(sortMultiKey([1, 2, 3])).toEqual([3, 2, 1]);
  });
  it('nilai besar (> 2^31)', () => {
    const big = 2 ** 40;
    expect(sortMultiKey([big, -big, big])).toEqual([-big, big, big]);
  });
  it('input tidak diubah', () => {
    const nums = [2, 3, 1, 3, 2];
    sortMultiKey(nums);
    expect(nums).toEqual([2, 3, 1, 3, 2]);
  });
  it('acak vs definisi', () => {
    const rnd = lcg(4);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 300; t++) {
      const nums = Array.from({ length: int(0, 15) }, () => int(-4, 4));
      const got = sortMultiKey(nums);
      expect([...got].sort((a, b) => a - b)).toEqual([...nums].sort((a, b) => a - b));
      const f = (x: number) => nums.filter((y) => y === x).length;
      for (let i = 0; i + 1 < got.length; i++) {
        const a = got[i]!;
        const b = got[i + 1]!;
        expect(f(a) < f(b) || (f(a) === f(b) && a >= b)).toBe(true);
      }
    }
  });
});
