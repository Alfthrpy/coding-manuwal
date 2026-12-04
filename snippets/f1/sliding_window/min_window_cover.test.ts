import { describe, expect, it } from 'vitest';
import { minWindowCover } from './min_window_cover';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const covers = (w: string, t: string) =>
  [...new Set(t)].every((ch) => count(w, ch) >= count(t, ch));
const count = (w: string, ch: string) => [...w].filter((x) => x === ch).length;

function bruteLen(s: string, t: string): number | null {
  let best: number | null = null;
  for (let i = 0; i < s.length; i++)
    for (let j = i; j < s.length; j++)
      if (covers(s.slice(i, j + 1), t) && (best === null || j - i + 1 < best)) best = j - i + 1;
  return best;
}

describe('minWindowCover', () => {
  it('contoh', () => {
    expect(minWindowCover('ADOBECODEBANC', 'ABC')).toBe('BANC');
    expect(minWindowCover('a', 'a')).toBe('a');
    expect(minWindowCover('a', 'aa')).toBe('');
  });
  it('edge case', () => {
    expect(minWindowCover('', 'a')).toBe('');
    expect(minWindowCover('abc', '')).toBe('');
    expect(minWindowCover('abc', 'd')).toBe('');
    expect(minWindowCover('aab', 'ab')).toBe('ab');
    expect(minWindowCover('bba', 'ab')).toBe('ba');
  });
  it('acak vs brute force', () => {
    const rnd = lcg(43);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let tt = 0; tt < 400; tt++) {
      const s = Array.from({ length: int(0, 10) }, () => 'abc'[int(0, 2)]!).join('');
      const t = Array.from({ length: int(1, 4) }, () => 'abc'[int(0, 2)]!).join('');
      const got = minWindowCover(s, t);
      const expected = bruteLen(s, t);
      if (expected === null) expect(got).toBe('');
      else {
        expect(got.length).toBe(expected);
        expect(s.includes(got)).toBe(true);
        expect(covers(got, t)).toBe(true);
      }
    }
  });
});
