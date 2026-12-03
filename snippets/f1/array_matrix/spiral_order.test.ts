import { describe, expect, it } from 'vitest';
import { spiralOrder } from './spiral_order';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function brute(matrix: number[][]): number[] {
  const out: number[] = [];
  let m = matrix.map((r) => [...r]);
  while (m.length > 0 && m[0]!.length > 0) {
    out.push(...m.shift()!);
    if (m.length === 0) break;
    // putar sisanya berlawanan jarum jam: transpose lalu balik urutan baris
    const rows = m.length;
    const cols = m[0]!.length;
    const t: number[][] = Array.from({ length: cols }, (_, j) =>
      Array.from({ length: rows }, (_, i) => m[i]![j]!),
    );
    m = t.reverse();
  }
  return out;
}

describe('spiralOrder', () => {
  it('contoh', () => {
    expect(
      spiralOrder([
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],
      ]),
    ).toEqual([1, 2, 3, 6, 9, 8, 7, 4, 5]);
    expect(
      spiralOrder([
        [1, 2, 3, 4],
        [5, 6, 7, 8],
        [9, 10, 11, 12],
      ]),
    ).toEqual([1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]);
  });
  it('edge case', () => {
    expect(spiralOrder([])).toEqual([]);
    expect(spiralOrder([[]])).toEqual([]);
    expect(spiralOrder([[5]])).toEqual([5]);
    expect(spiralOrder([[1, 2, 3]])).toEqual([1, 2, 3]);
    expect(spiralOrder([[1], [2], [3]])).toEqual([1, 2, 3]);
    expect(
      spiralOrder([
        [1, 2],
        [3, 4],
      ]),
    ).toEqual([1, 2, 4, 3]);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(5);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 300; t++) {
      const r = int(1, 6);
      const c = int(1, 6);
      const m = Array.from({ length: r }, () => Array.from({ length: c }, () => int(0, 99)));
      expect(spiralOrder(m)).toEqual(brute(m));
    }
  });
});
