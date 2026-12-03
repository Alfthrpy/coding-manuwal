import { describe, expect, it } from 'vitest';
import { threeSum } from './three_sum';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function brute(nums: number[]): string[] {
  const set = new Set<string>();
  for (let i = 0; i < nums.length; i++)
    for (let j = i + 1; j < nums.length; j++)
      for (let k = j + 1; k < nums.length; k++)
        if (nums[i]! + nums[j]! + nums[k]! === 0)
          set.add([nums[i]!, nums[j]!, nums[k]!].sort((a, b) => a - b).join(','));
  // urut leksikografis numerik, sama dengan keluaran threeSum
  return [...set].sort((x, y) => {
    const a = x.split(',').map(Number);
    const b = y.split(',').map(Number);
    return a[0]! - b[0]! || a[1]! - b[1]! || a[2]! - b[2]!;
  });
}

describe('threeSum', () => {
  it('contoh', () => {
    expect(threeSum([-1, 0, 1, 2, -1, -4])).toEqual([
      [-1, -1, 2],
      [-1, 0, 1],
    ]);
    expect(threeSum([0, 1, 1])).toEqual([]);
    expect(threeSum([0, 0, 0])).toEqual([[0, 0, 0]]);
  });
  it('edge case', () => {
    expect(threeSum([])).toEqual([]);
    expect(threeSum([0])).toEqual([]);
    expect(threeSum([0, 0])).toEqual([]);
    expect(threeSum([0, 0, 0, 0, 0])).toEqual([[0, 0, 0]]);
    expect(threeSum([1, 2, 3])).toEqual([]);
    expect(threeSum([-5, -4, -3])).toEqual([]);
  });
  it('nilai besar dan input tidak diubah', () => {
    const big = 2 ** 40;
    const nums = [big, -big, 0, 1];
    expect(threeSum(nums)).toEqual([[-big, 0, big]]);
    expect(nums).toEqual([big, -big, 0, 1]);
  });
  it('urutan numerik, bukan string', () => {
    expect(threeSum([-10, 2, 8, 1, -1, 0])).toEqual([
      [-10, 2, 8],
      [-1, 0, 1],
    ]);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(11);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 400; t++) {
      const nums = Array.from({ length: int(0, 10) }, () => int(-5, 5));
      expect(threeSum(nums).map((x) => x.join(','))).toEqual(brute(nums).map((x) => x));
    }
  });
});
