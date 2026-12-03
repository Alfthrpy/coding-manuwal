import { describe, expect, it } from 'vitest';
import { rangeAdd } from './difference_array';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('rangeAdd', () => {
  it('contoh', () => {
    expect(
      rangeAdd(
        [0, 0, 0, 0, 0],
        [
          [1, 3, 2],
          [2, 4, 3],
          [0, 2, -2],
        ],
      ),
    ).toEqual([-2, 0, 3, 5, 3]);
    expect(rangeAdd([1, 2, 3], [[0, 2, 10]])).toEqual([11, 12, 13]);
  });
  it('edge case', () => {
    expect(rangeAdd([], [])).toEqual([]);
    expect(rangeAdd([4], [])).toEqual([4]);
    expect(rangeAdd([4], [[0, 0, 3]])).toEqual([7]);
    expect(
      rangeAdd(
        [0, 0],
        [
          [1, 1, 5],
          [1, 1, -5],
        ],
      ),
    ).toEqual([0, 0]);
    expect(rangeAdd([0, 0], [[0, 1, 2 ** 40]])).toEqual([2 ** 40, 2 ** 40]);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(13);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 300; t++) {
      const n = int(1, 10);
      const nums = Array.from({ length: n }, () => int(-5, 5));
      const updates: [number, number, number][] = [];
      for (let q = int(0, 6); q > 0; q--) {
        const left = int(0, n - 1);
        updates.push([left, int(left, n - 1), int(-5, 5)]);
      }
      const expected = [...nums];
      for (const [l, r, d] of updates) for (let i = l; i <= r; i++) expected[i] = expected[i]! + d;
      expect(rangeAdd(nums, updates)).toEqual(expected);
    }
  });
});
