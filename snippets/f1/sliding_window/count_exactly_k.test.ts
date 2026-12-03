import { describe, expect, it } from 'vitest';
import { countExactlyK } from './count_exactly_k';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function brute(nums: number[], k: number): number {
  let total = 0;
  for (let i = 0; i < nums.length; i++)
    for (let j = i; j < nums.length; j++) if (new Set(nums.slice(i, j + 1)).size === k) total++;
  return total;
}

describe('countExactlyK', () => {
  it('contoh', () => {
    expect(countExactlyK([1, 2, 1, 2, 3], 2)).toBe(7);
    expect(countExactlyK([1, 2, 1, 3, 4], 3)).toBe(3);
  });
  it('edge case', () => {
    expect(countExactlyK([], 1)).toBe(0);
    expect(countExactlyK([1], 1)).toBe(1);
    expect(countExactlyK([1, 1, 1], 1)).toBe(6);
    expect(countExactlyK([1, 2, 3], 5)).toBe(0);
    expect(countExactlyK([1, 2], 0)).toBe(0);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(44);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 400; t++) {
      const nums = Array.from({ length: int(0, 10) }, () => int(1, 4));
      const k = int(0, 5);
      expect(countExactlyK(nums, k)).toBe(brute(nums, k));
    }
  });
});
