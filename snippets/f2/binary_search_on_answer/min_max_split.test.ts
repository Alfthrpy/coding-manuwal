import { describe, expect, it } from 'vitest';
import { minMaxSplit } from './min_max_split';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

// Brute force: coba semua pola potongan lewat bitmask pada n-1 celah.
function brute(nums: number[], k: number): number {
  const n = nums.length;
  let best = nums.reduce((a, b) => a + b, 0);
  for (let mask = 0; mask < 1 << (n - 1); mask++) {
    let parts = 1;
    let cur = 0;
    let worst = 0;
    for (let i = 0; i < n; i++) {
      cur += nums[i]!;
      if (i < n - 1 && (mask >> i) & 1) {
        worst = Math.max(worst, cur);
        cur = 0;
        parts++;
      }
    }
    worst = Math.max(worst, cur);
    if (parts <= k) best = Math.min(best, worst);
  }
  return best;
}

describe('minMaxSplit', () => {
  it('contoh', () => {
    expect(minMaxSplit([7, 2, 5, 10, 8], 2)).toBe(18);
    expect(minMaxSplit([1, 2, 3, 4, 5], 2)).toBe(9);
    expect(minMaxSplit([1, 4, 4], 3)).toBe(4);
  });
  it('edge case', () => {
    expect(minMaxSplit([], 3)).toBe(0);
    expect(minMaxSplit([5], 1)).toBe(5);
    expect(minMaxSplit([5], 4)).toBe(5);
    expect(minMaxSplit([3, 3, 3], 1)).toBe(9);
    expect(minMaxSplit([0, 0, 0], 2)).toBe(0);
  });
  it('nilai besar (> 2^31)', () => {
    const big = 2 ** 40;
    expect(minMaxSplit([big, big, big, big], 2)).toBe(2 * big);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(31);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 400; t++) {
      const nums = Array.from({ length: int(1, 8) }, () => int(0, 9));
      const k = int(1, 5);
      expect(minMaxSplit(nums, k)).toBe(brute(nums, k));
    }
  });
});
