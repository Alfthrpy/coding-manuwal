import { describe, expect, it } from 'vitest';
import { coordinateCompress } from './coordinate_compress';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('coordinateCompress', () => {
  it('contoh', () => {
    expect(coordinateCompress([100, 5, 5, 1000])).toEqual([1, 0, 0, 2]);
    expect(coordinateCompress([3, 1, 2])).toEqual([2, 0, 1]);
  });
  it('edge case', () => {
    expect(coordinateCompress([])).toEqual([]);
    expect(coordinateCompress([42])).toEqual([0]);
    expect(coordinateCompress([7, 7, 7])).toEqual([0, 0, 0]);
    expect(coordinateCompress([1, 2, 3])).toEqual([0, 1, 2]);
    expect(coordinateCompress([3, 2, 1])).toEqual([2, 1, 0]);
  });
  it('negatif, besar, dan bukan urutan string', () => {
    expect(coordinateCompress([-5, 2 ** 40, 0, -5])).toEqual([0, 2, 1, 0]);
    expect(coordinateCompress([10, 9, 100])).toEqual([1, 0, 2]);
  });
  it('acak: urutan relatif terjaga', () => {
    const rnd = lcg(8);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 300; t++) {
      const vals = Array.from({ length: int(0, 20) }, () => int(-50, 50));
      const out = coordinateCompress(vals);
      expect(new Set(out).size).toBe(new Set(vals).size);
      for (let i = 0; i < vals.length; i++)
        for (let j = 0; j < vals.length; j++) {
          expect(vals[i]! < vals[j]!).toBe(out[i]! < out[j]!);
          expect(vals[i] === vals[j]).toBe(out[i] === out[j]);
        }
    }
  });
});
