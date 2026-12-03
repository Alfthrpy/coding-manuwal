import { describe, expect, it } from 'vitest';
import { basicCalculator } from './basic_calculator';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function gen(rnd: () => number, depth: number): [string, number] {
  if (depth === 0 || rnd() < 0.3) {
    const n = Math.floor(rnd() * 21);
    return [String(n), n];
  }
  const [lt, lv] = gen(rnd, depth - 1);
  const [rt, rv] = gen(rnd, depth - 1);
  const op = rnd() < 0.5 ? '+' : '-';
  let right = rnd() < 0.5 ? `(${rt})` : rt;
  if (right === rt && op === '-' && /[+-]/.test(rt)) right = `(${rt})`;
  const val = op === '+' ? lv + rv : lv - rv;
  const text = `${lt} ${op} ${right}`;
  if (rnd() < 0.3) return [`-(${text})`, -val + 0];
  return [text, val];
}

describe('basicCalculator', () => {
  it('contoh', () => {
    expect(basicCalculator('1 + 1')).toBe(2);
    expect(basicCalculator(' 2-1 + 2 ')).toBe(3);
    expect(basicCalculator('(1+(4+5+2)-3)+(6+8)')).toBe(23);
  });
  it('edge case', () => {
    expect(basicCalculator('0')).toBe(0);
    expect(basicCalculator('-(2 + 3)')).toBe(-5);
    expect(basicCalculator('(-2)')).toBe(-2);
    expect(basicCalculator('1 - (-2)')).toBe(3);
    expect(basicCalculator('2147483647')).toBe(2147483647);
    expect(basicCalculator('10 - (2 - (3 - 4))')).toBe(7);
    expect(basicCalculator('((((5))))')).toBe(5);
  });
  it('acak vs pohon ekspresi', () => {
    const rnd = lcg(64);
    for (let t = 0; t < 500; t++) {
      const [text, value] = gen(rnd, 4);
      expect(basicCalculator(text)).toBe(value);
    }
  });
});
