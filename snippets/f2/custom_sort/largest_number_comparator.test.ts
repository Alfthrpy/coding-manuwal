import { describe, expect, it } from 'vitest';
import { largestNumber } from './largest_number_comparator';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function permutations(a: number[]): number[][] {
  if (a.length <= 1) return [a.slice()];
  const out: number[][] = [];
  a.forEach((x, i) => {
    const rest = [...a.slice(0, i), ...a.slice(i + 1)];
    for (const p of permutations(rest)) out.push([x, ...p]);
  });
  return out;
}

function brute(nums: number[]): string {
  if (nums.length === 0) return '';
  let best = '';
  for (const p of permutations(nums)) {
    const s = p.join('');
    if (s > best) best = s;
  }
  return best[0] === '0' ? '0' : best;
}

describe('largestNumber', () => {
  it('contoh', () => {
    expect(largestNumber([10, 2])).toBe('210');
    expect(largestNumber([3, 30, 34, 5, 9])).toBe('9534330');
  });
  it('edge case', () => {
    expect(largestNumber([])).toBe('');
    expect(largestNumber([1])).toBe('1');
    expect(largestNumber([0, 0, 0])).toBe('0');
    expect(largestNumber([0])).toBe('0');
    expect(largestNumber([20, 1])).toBe('201');
    expect(largestNumber([121, 12])).toBe('12121');
  });
  it('nilai besar', () => {
    expect(largestNumber([1e9, 1e9 - 1])).toBe('9999999991000000000');
  });
  it('input tidak diubah', () => {
    const nums = [10, 2];
    largestNumber(nums);
    expect(nums).toEqual([10, 2]);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(9);
    const pool = [0, 1, 2, 3, 9, 10, 12, 30, 34, 121, 128];
    for (let t = 0; t < 200; t++) {
      const len = Math.floor(rnd() * 7);
      const nums = Array.from({ length: len }, () => pool[Math.floor(rnd() * pool.length)]!);
      expect(largestNumber(nums)).toBe(brute(nums));
    }
  });
});
