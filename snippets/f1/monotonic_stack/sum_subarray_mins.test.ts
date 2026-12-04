import { describe, expect, it } from 'vitest';
import { sumSubarrayMins } from './sum_subarray_mins';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const MOD = 1_000_000_007;

function brute(arr: number[]): number {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    let low = Infinity;
    for (let j = i; j < arr.length; j++) {
      low = Math.min(low, arr[j]!);
      total = (total + low) % MOD;
    }
  }
  return total;
}

describe('sumSubarrayMins', () => {
  it('contoh', () => {
    expect(sumSubarrayMins([3, 1, 2, 4])).toBe(17);
    expect(sumSubarrayMins([11, 81, 94, 43, 3])).toBe(444);
  });
  it('edge case', () => {
    expect(sumSubarrayMins([])).toBe(0);
    expect(sumSubarrayMins([5])).toBe(5);
    expect(sumSubarrayMins([2, 2, 2])).toBe(12);
    expect(sumSubarrayMins([1, 2, 3])).toBe(10);
    expect(sumSubarrayMins([3, 2, 1])).toBe(10);
  });
  it('modulo pada n dan nilai maksimum soal', () => {
    const arr = new Array<number>(3000).fill(30000);
    expect(sumSubarrayMins(arr)).toBe(Number(((30000n * 3000n * 3001n) / 2n) % 1000000007n));
  });
  it('acak vs brute force', () => {
    const rnd = lcg(54);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 500; t++) {
      const arr = Array.from({ length: int(0, 10) }, () => int(1, 6));
      expect(sumSubarrayMins(arr)).toBe(brute(arr));
    }
  });
});
