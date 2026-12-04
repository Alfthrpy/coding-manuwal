import { describe, expect, it } from 'vitest';
import { validParentheses } from './valid_parentheses';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function brute(input: string): boolean {
  let s = input;
  let prev: string | null = null;
  while (prev !== s) {
    prev = s;
    s = s.split('()').join('').split('[]').join('').split('{}').join('');
  }
  return s === '';
}

describe('validParentheses', () => {
  it('contoh', () => {
    expect(validParentheses('()')).toBe(true);
    expect(validParentheses('()[]{}')).toBe(true);
    expect(validParentheses('(]')).toBe(false);
    expect(validParentheses('{[]}')).toBe(true);
    expect(validParentheses('([)]')).toBe(false);
  });
  it('edge case', () => {
    expect(validParentheses('')).toBe(true);
    expect(validParentheses('(')).toBe(false);
    expect(validParentheses(')')).toBe(false);
    expect(validParentheses('((')).toBe(false);
    expect(validParentheses('))')).toBe(false);
    expect(validParentheses(')(')).toBe(false);
    expect(validParentheses('('.repeat(1000) + ')'.repeat(1000))).toBe(true);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(61);
    for (let t = 0; t < 1000; t++) {
      const s = Array.from(
        { length: Math.floor(rnd() * 11) },
        () => '()[]{}'[Math.floor(rnd() * 6)]!,
      ).join('');
      expect(validParentheses(s)).toBe(brute(s));
    }
  });
});
