import { describe, expect, it } from 'vitest';
import { fib } from './fib_memo';

describe('fib', () => {
  it('contoh dan edge case', () => {
    expect([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => fib(n))).toEqual([
      0n,
      1n,
      1n,
      2n,
      3n,
      5n,
      8n,
      13n,
      21n,
      34n,
    ]);
    expect(fib(90)).toBe(2880067194370816120n);
  });
  it('sama dengan versi iteratif (n sampai 300)', () => {
    let a = 0n;
    let b = 1n;
    for (let n = 0; n < 300; n++) {
      expect(fib(n)).toBe(a);
      [a, b] = [b, a + b];
    }
  });
});
