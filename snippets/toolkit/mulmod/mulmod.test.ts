import { describe, expect, it } from 'vitest';
import { modPow, mulmod, mulmod31 } from './mulmod';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const MOD = 1_000_000_007;

describe('mulmod', () => {
  it('contoh', () => {
    expect(mulmod(3, 4, 5)).toBe(2);
    expect(mulmod(0, 123, 7)).toBe(0);
    expect(mulmod(1, 1, 1)).toBe(0);
  });
  it('perkalian biasa salah, mulmod benar', () => {
    const a = MOD - 1;
    expect((a * a) % MOD).not.toBe(1); // a*a melewati 2^53 -> presisi hilang
    expect(mulmod(a, a, MOD)).toBe(1); // (-1)^2 = 1
    expect(mulmod31(a, a, MOD)).toBe(1);
  });
  it('negatif dinormalkan', () => {
    expect(mulmod(-3, 4, 5)).toBe(3);
  });
  it('nilai sangat besar', () => {
    const m = 2 ** 53 - 111;
    const a = m - 1;
    expect(mulmod(a, a, m)).toBe(1);
  });
  it('mulmod31 sama dengan mulmod (acak)', () => {
    const rnd = lcg(11);
    for (let t = 0; t < 1000; t++) {
      const m = 2 + Math.floor(rnd() * (2 ** 31 - 2));
      const a = Math.floor(rnd() * m);
      const b = Math.floor(rnd() * m);
      expect(mulmod31(a, b, m)).toBe(mulmod(a, b, m));
    }
  });
});

describe('modPow', () => {
  it('contoh', () => {
    expect(modPow(2, 10, 1000)).toBe(24);
    expect(modPow(5, 0, 13)).toBe(1);
    expect(modPow(5, 3, 1)).toBe(0);
  });
  it('kecil Fermat', () => {
    expect(modPow(2, MOD - 1, MOD)).toBe(1);
    expect(modPow(123456789, MOD - 1, MOD)).toBe(1);
  });
  it('pangkat besar vs BigInt', () => {
    const big = (a: bigint, e: bigint, m: bigint) => {
      let r = 1n;
      a %= m;
      while (e > 0n) {
        if (e & 1n) r = (r * a) % m;
        a = (a * a) % m;
        e >>= 1n;
      }
      return r;
    };
    expect(BigInt(modPow(7, 2 ** 40, MOD))).toBe(big(7n, 2n ** 40n, BigInt(MOD)));
  });
});
