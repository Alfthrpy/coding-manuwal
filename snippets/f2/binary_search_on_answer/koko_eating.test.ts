import { describe, expect, it } from 'vitest';
import { kokoEating } from './koko_eating';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function brute(piles: number[], h: number): number {
  for (let speed = 1; speed <= Math.max(...piles); speed++) {
    let total = 0;
    for (const p of piles) total += Math.ceil(p / speed);
    if (total <= h) return speed;
  }
  throw new Error('tidak mungkin: speed = max(piles) selalu cukup');
}

describe('kokoEating', () => {
  it('contoh', () => {
    expect(kokoEating([3, 6, 7, 11], 8)).toBe(4);
    expect(kokoEating([30, 11, 23, 4, 20], 5)).toBe(30);
    expect(kokoEating([30, 11, 23, 4, 20], 6)).toBe(23);
  });
  it('edge case', () => {
    expect(kokoEating([], 5)).toBe(0);
    expect(kokoEating([1], 1)).toBe(1);
    expect(kokoEating([10], 1)).toBe(10);
    expect(kokoEating([10], 10)).toBe(1);
    expect(kokoEating([5, 5, 5], 3)).toBe(5);
  });
  it('nilai besar', () => {
    const big = 1e9;
    expect(kokoEating([big], 2)).toBe(big / 2);
    expect(kokoEating([big, big], 2)).toBe(big);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(41);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 400; t++) {
      const piles = Array.from({ length: int(1, 6) }, () => int(1, 30));
      const h = int(piles.length, piles.length + 20);
      expect(kokoEating(piles, h)).toBe(brute(piles, h));
    }
  });
});
