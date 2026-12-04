import { describe, expect, it } from 'vitest';
import { MOD, mod, modAdd, modInverse, modSub } from './mod_ops';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('mod ops', () => {
  it('mod menormalkan negatif', () => {
    expect(-3 % 5).toBe(-3);
    expect(mod(-3, 5)).toBe(2);
    expect(mod(5, 5)).toBe(0);
    expect(mod(-10, 5)).toBe(0);
  });
  it('add / sub', () => {
    expect(modAdd(MOD - 1, 5)).toBe(4);
    expect(modSub(2, 5, 7)).toBe(4);
    expect(modSub(0, 1)).toBe(MOD - 1);
  });
  it('modInverse', () => {
    expect(modInverse(3, 7)).toBe(5);
    expect(modInverse(1)).toBe(1);
    expect(modInverse(-3, 7)).toBe(2); // -3 sama dengan 4 (mod 7), dan 4 * 2 = 8 = 1
    expect(() => modInverse(4, 8)).toThrow(RangeError);
    expect(() => modInverse(0, 7)).toThrow(RangeError);
  });
  it('a * inv(a) = 1 (acak, dicek dengan BigInt)', () => {
    const rnd = lcg(2);
    for (let t = 0; t < 500; t++) {
      const a = 1 + Math.floor(rnd() * (MOD - 1));
      const inv = modInverse(a);
      expect((BigInt(a) * BigInt(inv)) % BigInt(MOD)).toBe(1n);
    }
  });
});
