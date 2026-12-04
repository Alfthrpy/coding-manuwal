import { describe, expect, it } from 'vitest';
import { combinationSum } from './combination_sum';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const canon = (lists: number[][]): string[] =>
  lists.map((x) => JSON.stringify([...x].sort((a, b) => a - b))).sort();

// Brute force: coba pakai atau lewati tiap kandidat, kumpulkan multiset berjumlah target.
function brute(cands: number[], target: number): string[] {
  const found = new Set<string>();
  const go = (i: number, remain: number, path: number[]): void => {
    if (remain === 0) {
      found.add(JSON.stringify(path));
      return;
    }
    if (i === cands.length || remain < 0) return;
    go(i, remain - cands[i]!, [...path, cands[i]!]);
    go(i + 1, remain, path);
  };
  go(0, target, []);
  return [...found].sort();
}

describe('combinationSum', () => {
  it('contoh', () => {
    expect(canon(combinationSum([2, 3, 6, 7], 7))).toEqual(canon([[2, 2, 3], [7]]));
    expect(canon(combinationSum([2, 3, 5], 8))).toEqual(
      canon([
        [2, 2, 2, 2],
        [2, 3, 3],
        [3, 5],
      ]),
    );
    expect(combinationSum([2], 1)).toEqual([]);
  });
  it('edge case', () => {
    expect(combinationSum([], 5)).toEqual([]);
    expect(combinationSum([1], 0)).toEqual([[]]);
    expect(combinationSum([5], 5)).toEqual([[5]]);
    expect(combinationSum([1], 4)).toEqual([[1, 1, 1, 1]]);
    expect(combinationSum([7, 8], 3)).toEqual([]);
  });
  it('nilai besar (> 2^31) dipangkas cepat', () => {
    const big = 2 ** 40;
    expect(canon(combinationSum([big, big + 1], big))).toEqual(canon([[big]]));
  });
  it('input tidak diubah', () => {
    const cands = [3, 2];
    combinationSum(cands, 5);
    expect(cands).toEqual([3, 2]);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(71);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 300; t++) {
      const pool = [1, 2, 3, 4, 5, 6, 7, 8];
      const cands: number[] = [];
      for (let c = int(0, 4); c > 0; c--) cands.push(pool.splice(int(0, pool.length - 1), 1)[0]!);
      const target = int(0, 14);
      expect(canon(combinationSum(cands, target))).toEqual(
        brute(
          [...cands].sort((a, b) => a - b),
          target,
        )
          .map((s) => JSON.stringify((JSON.parse(s) as number[]).sort((a, b) => a - b)))
          .sort(),
      );
    }
  });
});
