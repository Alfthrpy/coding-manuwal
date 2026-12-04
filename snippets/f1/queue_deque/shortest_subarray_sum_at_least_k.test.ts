import { describe, expect, it } from 'vitest';
import { shortestSubarraySumAtLeastK } from './shortest_subarray_sum_at_least_k';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function brute(nums: number[], k: number): number {
  let best = -1;
  for (let i = 0; i < nums.length; i++) {
    let total = 0;
    for (let j = i; j < nums.length; j++) {
      total += nums[j]!;
      if (total >= k && (best === -1 || j - i + 1 < best)) best = j - i + 1;
    }
  }
  return best;
}

describe('shortestSubarraySumAtLeastK', () => {
  it('contoh', () => {
    expect(shortestSubarraySumAtLeastK([1], 1)).toBe(1);
    expect(shortestSubarraySumAtLeastK([1, 2], 4)).toBe(-1);
    expect(shortestSubarraySumAtLeastK([2, -1, 2], 3)).toBe(3);
  });
  it('edge case', () => {
    expect(shortestSubarraySumAtLeastK([], 1)).toBe(-1);
    expect(shortestSubarraySumAtLeastK([5], 5)).toBe(1);
    expect(shortestSubarraySumAtLeastK([-1, -2], 1)).toBe(-1);
    expect(shortestSubarraySumAtLeastK([84, -37, 32, 40, 95], 167)).toBe(3);
    expect(shortestSubarraySumAtLeastK([1, 1, 1], 2)).toBe(2);
    expect(shortestSubarraySumAtLeastK([2 ** 40, -(2 ** 40), 2 ** 40], 2 ** 40)).toBe(1);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(74);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 600; t++) {
      const nums = Array.from({ length: int(0, 10) }, () => int(-5, 6));
      const k = int(1, 10);
      expect(shortestSubarraySumAtLeastK(nums, k)).toBe(brute(nums, k));
    }
  });
});
