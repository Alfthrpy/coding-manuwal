import { describe, expect, it } from 'vitest';
import { searchRotated } from './search_rotated';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('searchRotated', () => {
  it('contoh', () => {
    expect(searchRotated([4, 5, 6, 7, 0, 1, 2], 0)).toBe(4);
    expect(searchRotated([4, 5, 6, 7, 0, 1, 2], 3)).toBe(-1);
    expect(searchRotated([1], 0)).toBe(-1);
  });
  it('edge case', () => {
    expect(searchRotated([], 1)).toBe(-1);
    expect(searchRotated([1], 1)).toBe(0);
    expect(searchRotated([1, 3], 3)).toBe(1);
    expect(searchRotated([3, 1], 1)).toBe(1);
    expect(searchRotated([3, 1], 3)).toBe(0);
    expect(searchRotated([1, 2, 3, 4], 3)).toBe(2);
  });
  it('negatif dan nilai besar (> 2^31)', () => {
    const big = 2 ** 40;
    const nums = [5, big, -big, -3, 0];
    nums.forEach((x, i) => expect(searchRotated(nums, x)).toBe(i));
    expect(searchRotated(nums, 1)).toBe(-1);
  });
  it('acak vs indexOf', () => {
    const rnd = lcg(15);
    for (let t = 0; t < 300; t++) {
      const n = 1 + Math.floor(rnd() * 12);
      const pool = Array.from({ length: 41 }, (_, i) => i - 20);
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(rnd() * (i + 1));
        [pool[i], pool[j]] = [pool[j]!, pool[i]!];
      }
      const base = pool.slice(0, n).sort((a, b) => a - b);
      const k = Math.floor(rnd() * n);
      const nums = [...base.slice(k), ...base.slice(0, k)];
      for (let target = -22; target <= 22; target++) {
        expect(searchRotated(nums, target)).toBe(nums.indexOf(target));
      }
    }
  });
});
