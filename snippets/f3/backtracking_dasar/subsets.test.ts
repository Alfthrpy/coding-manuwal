import { describe, expect, it } from 'vitest';
import { subsets } from './subsets';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const canon = (lists: number[][]): string[] => lists.map((x) => JSON.stringify(x)).sort();

// Brute force: bitmask lalu buang kembar lewat Set.
function brute(nums: number[]): string[] {
  const s = [...nums].sort((a, b) => a - b);
  const found = new Set<string>();
  for (let mask = 0; mask < 1 << s.length; mask++) {
    found.add(JSON.stringify(s.filter((_, i) => (mask >> i) & 1)));
  }
  return [...found].sort();
}

describe('subsets', () => {
  it('contoh', () => {
    expect(canon(subsets([1, 2, 3]))).toEqual(
      canon([[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]]),
    );
    expect(canon(subsets([1, 2, 2]))).toEqual(canon([[], [1], [2], [1, 2], [2, 2], [1, 2, 2]]));
  });
  it('edge case', () => {
    expect(subsets([])).toEqual([[]]);
    expect(canon(subsets([0]))).toEqual(canon([[], [0]]));
    expect(canon(subsets([5, 5, 5]))).toEqual(canon([[], [5], [5, 5], [5, 5, 5]]));
  });
  it('negatif dan jumlah', () => {
    expect(subsets([-1, -2, 3, 4, 5])).toHaveLength(32);
    expect(canon(subsets([-1, -1]))).toEqual(canon([[], [-1], [-1, -1]]));
  });
  it('input tidak diubah, hasil independen', () => {
    const nums = [3, 1, 2];
    const out = subsets(nums);
    expect(nums).toEqual([3, 1, 2]);
    out[0]!.push(99);
    expect(out.slice(1).flat()).not.toContain(99);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(51);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 300; t++) {
      const nums = Array.from({ length: int(0, 8) }, () => int(-3, 3));
      expect(canon(subsets(nums))).toEqual(brute(nums));
    }
  });
});
