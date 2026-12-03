import { describe, expect, it } from 'vitest';
import { groupByKey } from './group_by_key';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const normalize = (groups: string[][]) =>
  groups.map((g) => [...g].sort()).sort((a, b) => a.join('|').localeCompare(b.join('|')));

describe('groupByKey', () => {
  it('contoh', () => {
    expect(groupByKey(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])).toEqual([
      ['eat', 'tea', 'ate'],
      ['tan', 'nat'],
      ['bat'],
    ]);
  });
  it('edge case', () => {
    expect(groupByKey([])).toEqual([]);
    expect(groupByKey([''])).toEqual([['']]);
    expect(groupByKey(['a'])).toEqual([['a']]);
    expect(groupByKey(['ab', 'ab'])).toEqual([['ab', 'ab']]);
    expect(groupByKey(['ab', 'abc'])).toEqual([['ab'], ['abc']]);
  });
  it('acak vs brute force', () => {
    const rnd = lcg(8);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 300; t++) {
      const words = Array.from({ length: int(0, 8) }, () =>
        Array.from({ length: int(0, 4) }, () => 'abc'[int(0, 2)]!).join(''),
      );
      const brute: string[][] = [];
      for (const w of words) {
        const key = [...w].sort().join('');
        const g = brute.find((x) => [...x[0]!].sort().join('') === key);
        if (g) g.push(w);
        else brute.push([w]);
      }
      expect(normalize(groupByKey(words))).toEqual(normalize(brute));
    }
  });
});
