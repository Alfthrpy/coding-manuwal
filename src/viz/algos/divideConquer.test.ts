import { describe, expect, it } from 'vitest';
import { bestSubarray, fastPowFrames, maxSubFrames } from './divideConquer';

const last = <T>(a: T[]): T => a[a.length - 1]!;

describe('maxSubFrames', () => {
  it('contoh klasik [-2,1,-3,4,-1,2,1,-5,4] ... dipotong 8 -> 6', () => {
    expect(last(maxSubFrames([-2, 1, -3, 4, -1, 2, 1, -5])).vars?.jawaban).toBe(6);
  });
  it('acak vs brute force (termasuk semua negatif)', () => {
    let seed = 41;
    const r = (m: number) => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) % m;
    for (let t = 0; t < 250; t++) {
      const a = Array.from({ length: r(8) + 1 }, () => r(15) - 7);
      expect(last(maxSubFrames(a)).vars?.jawaban).toBe(bestSubarray(a));
    }
  });
  it('kosong dan satu elemen', () => {
    expect(maxSubFrames([]).length).toBe(1);
    expect(last(maxSubFrames([-3])).vars?.jawaban).toBe(-3);
  });
  it('simpul pohon punya posisi dalam 0..100', () => {
    for (const fr of maxSubFrames([1, -2, 3, 4, -1]))
      for (const nd of fr.state.tree.nodes) {
        expect(nd.x).toBeGreaterThanOrEqual(0);
        expect(nd.x).toBeLessThanOrEqual(100);
        expect(nd.y).toBeGreaterThanOrEqual(0);
        expect(nd.y).toBeLessThanOrEqual(100);
      }
  });
});

describe('fastPowFrames', () => {
  it('hasil benar (BigInt) untuk banyak x dan e', () => {
    for (let x = 1; x <= 9; x++)
      for (let e = 0; e <= 30; e++) {
        expect(last(fastPowFrames(x, e)).vars?.jawaban).toBe((BigInt(x) ** BigInt(e)).toString());
      }
  });
  it('jumlah perkalian <= 2*(log2 e + 1)', () => {
    const f = last(fastPowFrames(3, 29));
    expect(Number(f.vars?.perkalian)).toBeLessThanOrEqual(2 * (Math.floor(Math.log2(29)) + 1));
  });
});
