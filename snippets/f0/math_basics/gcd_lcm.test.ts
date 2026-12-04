import { describe, expect, it } from 'vitest';
import { gcd, lcm } from './gcd_lcm';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function slowGcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  let best = Math.max(a, b);
  if (a === 0 && b === 0) return 0;
  for (; best > 1; best--) if (a % best === 0 && b % best === 0) return best;
  return 1;
}

describe('gcd / lcm', () => {
  it('contoh dan edge case', () => {
    expect(gcd(12, 18)).toBe(6);
    expect(gcd(7, 13)).toBe(1);
    expect(gcd(0, 5)).toBe(5);
    expect(gcd(5, 0)).toBe(5);
    expect(gcd(0, 0)).toBe(0);
    expect(gcd(-12, 18)).toBe(6);
    expect(lcm(4, 6)).toBe(12);
    expect(lcm(0, 6)).toBe(0);
    expect(lcm(-4, 6)).toBe(12);
    expect(lcm(1e12, 1e12)).toBe(1e12);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(9);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 500; t++) {
      const a = int(-300, 300);
      const b = int(-300, 300);
      expect(gcd(a, b)).toBe(slowGcd(a, b));
      if (a !== 0 && b !== 0) expect(lcm(a, b) % Math.abs(a)).toBe(0);
    }
  });
});
