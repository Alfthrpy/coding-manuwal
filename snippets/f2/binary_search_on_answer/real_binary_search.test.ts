import { describe, expect, it } from 'vitest';
import { realBinarySearch } from './real_binary_search';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const close = (a: number, b: number, rel = 1e-9): boolean =>
  Math.abs(a - b) <= rel * Math.max(1, Math.abs(a), Math.abs(b));

describe('realBinarySearch', () => {
  it('contoh', () => {
    expect(
      close(
        realBinarySearch(0, 2, (x) => x * x >= 2),
        Math.SQRT2,
        1e-12,
      ),
    ).toBe(true);
    expect(
      close(
        realBinarySearch(0, 10, (x) => x ** 3 >= 27),
        3,
        1e-12,
      ),
    ).toBe(true);
  });
  it('edge case', () => {
    expect(Math.abs(realBinarySearch(0, 1, () => true))).toBeLessThan(1e-12); // mendekati batas kiri
    expect(realBinarySearch(5, 5, () => true)).toBe(5);
    expect(
      close(
        realBinarySearch(0, 1, (x) => x >= 1),
        1,
      ),
    ).toBe(true);
  });
  it('negatif dan nilai besar', () => {
    expect(
      close(
        realBinarySearch(-10, 10, (x) => x >= -2.5),
        -2.5,
        1e-12,
      ),
    ).toBe(true);
    expect(
      close(
        realBinarySearch(0, 1e18, (x) => x >= 1e17),
        1e17,
        1e-12,
      ),
    ).toBe(true);
  });
  it('selalu berhenti pada rentang sangat kecil', () => {
    expect(realBinarySearch(1, 1 + 1e-15, (x) => x >= 1 + 5e-16)).toBeGreaterThanOrEqual(1);
  });
  it('acak: akar kuadrat', () => {
    const rnd = lcg(77);
    for (let t = 0; t < 300; t++) {
      const v = rnd() * 1e6;
      const got = realBinarySearch(0, Math.max(1, v), (x) => x * x >= v);
      expect(close(got, Math.sqrt(v), 1e-9)).toBe(true);
    }
  });
});
