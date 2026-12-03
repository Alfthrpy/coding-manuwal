import { describe, expect, it } from 'vitest';
import { largestRectangle } from './largest_rectangle';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function brute(h: number[]): number {
  let best = 0;
  for (let i = 0; i < h.length; i++) {
    let low = h[i]!;
    for (let j = i; j < h.length; j++) {
      low = Math.min(low, h[j]!);
      best = Math.max(best, low * (j - i + 1));
    }
  }
  return best;
}

describe('largestRectangle', () => {
  it('contoh', () => {
    expect(largestRectangle([2, 1, 5, 6, 2, 3])).toBe(10);
    expect(largestRectangle([2, 4])).toBe(4);
  });
  it('edge case', () => {
    expect(largestRectangle([])).toBe(0);
    expect(largestRectangle([5])).toBe(5);
    expect(largestRectangle([0, 0])).toBe(0);
    expect(largestRectangle([3, 3, 3])).toBe(9);
    expect(largestRectangle([1, 2, 3, 4, 5])).toBe(9);
    expect(largestRectangle([5, 4, 3, 2, 1])).toBe(9);
    expect(largestRectangle([1e9, 1e9, 1e9])).toBe(3e9);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(53);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 500; t++) {
      const h = Array.from({ length: int(0, 10) }, () => int(0, 6));
      expect(largestRectangle(h)).toBe(brute(h));
    }
  });
});
