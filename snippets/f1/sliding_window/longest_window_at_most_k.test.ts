import { describe, expect, it } from 'vitest';
import { longestWindowAtMostK } from './longest_window_at_most_k';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function brute(s: string, k: number): number {
  let best = 0;
  for (let i = 0; i < s.length; i++)
    for (let j = i; j < s.length; j++)
      if (new Set(s.slice(i, j + 1)).size <= k) best = Math.max(best, j - i + 1);
  return best;
}

describe('longestWindowAtMostK', () => {
  it('contoh', () => {
    expect(longestWindowAtMostK('eceba', 2)).toBe(3);
    expect(longestWindowAtMostK('aa', 1)).toBe(2);
  });
  it('edge case', () => {
    expect(longestWindowAtMostK('', 2)).toBe(0);
    expect(longestWindowAtMostK('abc', 0)).toBe(0);
    expect(longestWindowAtMostK('a', 1)).toBe(1);
    expect(longestWindowAtMostK('abc', 5)).toBe(3);
    expect(longestWindowAtMostK('aaaa', 1)).toBe(4);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(42);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 400; t++) {
      const s = Array.from({ length: int(0, 12) }, () => 'abcd'[int(0, 3)]!).join('');
      const k = int(0, 5);
      expect(longestWindowAtMostK(s, k)).toBe(brute(s, k));
    }
  });
});
