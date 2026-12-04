import { describe, expect, it } from 'vitest';
import { upperBound } from './upper_bound';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const linear = (nums: number[], t: number): number => {
  const i = nums.findIndex((x) => x > t);
  return i === -1 ? nums.length : i;
};

describe('upperBound', () => {
  it('contoh', () => {
    expect(upperBound([1, 3, 3, 5, 8], 3)).toBe(3);
    expect(upperBound([1, 3, 3, 5, 8], 4)).toBe(3);
    expect(upperBound([5, 7, 7, 8, 8, 10], 8)).toBe(5);
  });
  it('edge case', () => {
    expect(upperBound([], 5)).toBe(0);
    expect(upperBound([5], 5)).toBe(1);
    expect(upperBound([5], 4)).toBe(0);
    expect(upperBound([2, 2, 2, 2], 2)).toBe(4);
    expect(upperBound([1, 2, 3], 100)).toBe(3);
    expect(upperBound([1, 2, 3], -100)).toBe(0);
  });
  it('negatif dan nilai besar (> 2^31)', () => {
    const big = 2 ** 40;
    expect(upperBound([-big, -3, 0, big], -3)).toBe(2);
    expect(upperBound([-big, -3, 0, big], big)).toBe(4);
  });
  it('acak vs scan linear', () => {
    const rnd = lcg(12);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 500; t++) {
      const nums = Array.from({ length: int(0, 15) }, () => int(-10, 10)).sort((a, b) => a - b);
      const target = int(-12, 12);
      expect(upperBound(nums, target)).toBe(linear(nums, target));
    }
  });
});
