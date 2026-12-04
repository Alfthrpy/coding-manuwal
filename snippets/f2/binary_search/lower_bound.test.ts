import { describe, expect, it } from 'vitest';
import { lowerBound } from './lower_bound';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const linear = (nums: number[], t: number): number => {
  const i = nums.findIndex((x) => x >= t);
  return i === -1 ? nums.length : i;
};

describe('lowerBound', () => {
  it('contoh', () => {
    expect(lowerBound([1, 3, 3, 5, 8], 3)).toBe(1);
    expect(lowerBound([1, 3, 3, 5, 8], 4)).toBe(3);
    expect(lowerBound([1, 3, 5, 6], 2)).toBe(1);
  });
  it('edge case', () => {
    expect(lowerBound([], 5)).toBe(0);
    expect(lowerBound([5], 5)).toBe(0);
    expect(lowerBound([5], 6)).toBe(1);
    expect(lowerBound([5], 4)).toBe(0);
    expect(lowerBound([2, 2, 2, 2], 2)).toBe(0);
    expect(lowerBound([1, 2, 3], 100)).toBe(3);
    expect(lowerBound([1, 2, 3], -100)).toBe(0);
  });
  it('negatif dan nilai besar (> 2^31)', () => {
    const big = 2 ** 40;
    expect(lowerBound([-big, -3, 0, big], -3)).toBe(1);
    expect(lowerBound([-big, -3, 0, big], big)).toBe(3);
  });
  it('acak vs scan linear', () => {
    const rnd = lcg(6);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 500; t++) {
      const nums = Array.from({ length: int(0, 15) }, () => int(-10, 10)).sort((a, b) => a - b);
      const target = int(-12, 12);
      expect(lowerBound(nums, target)).toBe(linear(nums, target));
    }
  });
});
