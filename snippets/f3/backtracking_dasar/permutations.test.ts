import { describe, expect, it } from 'vitest';
import { permutations } from './permutations';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const canon = (lists: number[][]): string[] => lists.map((x) => JSON.stringify(x)).sort();

// Brute force: semua permutasi dengan duplikat, lalu buang kembar lewat Set.
function brute(a: number[]): string[] {
  const all = (xs: number[]): number[][] => {
    if (xs.length <= 1) return [xs.slice()];
    const out: number[][] = [];
    xs.forEach((x, i) => {
      for (const p of all([...xs.slice(0, i), ...xs.slice(i + 1)])) out.push([x, ...p]);
    });
    return out;
  };
  return [...new Set(all(a).map((p) => JSON.stringify(p)))].sort();
}

describe('permutations', () => {
  it('contoh', () => {
    expect(canon(permutations([1, 2, 3]))).toEqual(
      canon([
        [1, 2, 3],
        [1, 3, 2],
        [2, 1, 3],
        [2, 3, 1],
        [3, 1, 2],
        [3, 2, 1],
      ]),
    );
    expect(canon(permutations([1, 1, 2]))).toEqual(
      canon([
        [1, 1, 2],
        [1, 2, 1],
        [2, 1, 1],
      ]),
    );
  });
  it('edge case', () => {
    expect(permutations([])).toEqual([[]]);
    expect(permutations([7])).toEqual([[7]]);
    expect(permutations([2, 2, 2])).toEqual([[2, 2, 2]]);
  });
  it('negatif dan jumlah', () => {
    expect(permutations([-1, 0, 5, 9, 2 ** 40])).toHaveLength(120);
  });
  it('tanpa kembar, input tidak diubah', () => {
    const nums = [2, 1, 2, 1];
    const out = permutations(nums);
    expect(nums).toEqual([2, 1, 2, 1]);
    expect(out).toHaveLength(6);
    expect(new Set(out.map((p) => JSON.stringify(p))).size).toBe(6);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(61);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 200; t++) {
      const nums = Array.from({ length: int(0, 6) }, () => int(-2, 2));
      expect(canon(permutations(nums))).toEqual(brute(nums));
    }
  });
});
