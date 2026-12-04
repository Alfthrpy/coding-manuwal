import { describe, expect, it } from 'vitest';
import { buildPrefix2d, regionSum } from './prefix_sum_2d';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('prefix sum 2D', () => {
  it('contoh', () => {
    const m = [
      [3, 0, 1, 4, 2],
      [5, 6, 3, 2, 1],
      [1, 2, 0, 1, 5],
      [4, 1, 0, 1, 7],
      [1, 0, 3, 0, 5],
    ];
    const p = buildPrefix2d(m);
    expect(regionSum(p, 2, 1, 4, 3)).toBe(8);
    expect(regionSum(p, 1, 1, 2, 2)).toBe(11);
    expect(regionSum(p, 1, 2, 2, 4)).toBe(12);
  });
  it('edge case', () => {
    expect(buildPrefix2d([])).toEqual([[0]]);
    expect(regionSum(buildPrefix2d([[7]]), 0, 0, 0, 0)).toBe(7);
    expect(
      regionSum(
        buildPrefix2d([
          [-1, -2],
          [-3, -4],
        ]),
        0,
        0,
        1,
        1,
      ),
    ).toBe(-10);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(9);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 200; t++) {
      const rows = int(1, 6);
      const cols = int(1, 6);
      const m = Array.from({ length: rows }, () => Array.from({ length: cols }, () => int(-9, 9)));
      const p = buildPrefix2d(m);
      const r1 = int(0, rows - 1);
      const r2 = int(r1, rows - 1);
      const c1 = int(0, cols - 1);
      const c2 = int(c1, cols - 1);
      let expected = 0;
      for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) expected += m[r]![c]!;
      expect(regionSum(p, r1, c1, r2, c2)).toBe(expected);
    }
  });
});
