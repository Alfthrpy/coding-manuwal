import { describe, expect, it } from 'vitest';
import { transposeRotateMatrix } from './transpose_rotate_matrix';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function rotated(m: number[][]): number[][] {
  const a = m.map((r) => [...r]);
  transposeRotateMatrix(a);
  return a;
}

describe('transposeRotateMatrix', () => {
  it('contoh', () => {
    expect(
      rotated([
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],
      ]),
    ).toEqual([
      [7, 4, 1],
      [8, 5, 2],
      [9, 6, 3],
    ]);
    expect(
      rotated([
        [1, 2],
        [3, 4],
      ]),
    ).toEqual([
      [3, 1],
      [4, 2],
    ]);
  });
  it('edge case', () => {
    expect(rotated([])).toEqual([]);
    expect(rotated([[1]])).toEqual([[1]]);
  });
  it('acak vs rumus langsung', () => {
    const rnd = lcg(3);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 200; t++) {
      const n = int(1, 7);
      const m = Array.from({ length: n }, () => Array.from({ length: n }, () => int(0, 99)));
      // hasil putar: baris i, kolom j berasal dari m[n-1-j][i]
      const expected = Array.from({ length: n }, (_, i) =>
        Array.from({ length: n }, (_, j) => m[n - 1 - j]![i]!),
      );
      expect(rotated(m)).toEqual(expected);
    }
  });
});
