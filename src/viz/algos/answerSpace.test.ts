import { describe, expect, it } from 'vitest';
import { answerFrames, groupGreedy, splitArrayAnswer } from './answerSpace';

const last = <T>(a: T[]): T => a[a.length - 1]!;

function brute(nums: number[], m: number): number {
  const n = nums.length;
  let best = Infinity;
  const go = (i: number, parts: number, curMax: number) => {
    if (i === n) {
      best = Math.min(best, curMax);
      return;
    }
    let s = 0;
    for (let j = i; j < n; j++) {
      s += nums[j]!;
      if (parts + 1 <= m) go(j + 1, parts + 1, Math.max(curMax, s));
    }
  };
  go(0, 0, 0);
  return best;
}

describe('answerFrames', () => {
  it('contoh LeetCode [7,2,5,10,8], m=2 -> 18', () => {
    expect(last(answerFrames([7, 2, 5, 10, 8], 2)).vars?.jawaban).toBe(18);
  });
  it('acak vs brute force', () => {
    let seed = 13;
    const r = (x: number) => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) % x;
    for (let t = 0; t < 200; t++) {
      const n = r(6) + 1;
      const nums = Array.from({ length: n }, () => r(9) + 1);
      const m = r(n) + 1;
      expect(splitArrayAnswer(nums, m)).toBe(brute(nums, m));
      expect(last(answerFrames(nums, m)).vars?.jawaban).toBe(brute(nums, m));
    }
  });
  it('predikat monoton: layak untuk semua cap >= jawaban', () => {
    const nums = [7, 2, 5, 10, 8];
    const ans = splitArrayAnswer(nums, 2);
    for (let cap = 10; cap <= 32; cap++)
      expect(groupGreedy(nums, cap).length <= 2).toBe(cap >= ans);
  });
  it('satu elemen dan m = n', () => {
    expect(last(answerFrames([5], 1)).vars?.jawaban).toBe(5);
    expect(last(answerFrames([4, 9, 2], 3)).vars?.jawaban).toBe(9);
  });
});
