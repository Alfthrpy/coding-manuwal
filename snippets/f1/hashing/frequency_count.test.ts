import { describe, expect, it } from 'vitest';
import { frequencyCount } from './frequency_count';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('frequencyCount', () => {
  it('contoh', () => {
    expect(frequencyCount(['a', 'b', 'a'])).toEqual(
      new Map([
        ['a', 2],
        ['b', 1],
      ]),
    );
  });
  it('edge case', () => {
    expect(frequencyCount([]).size).toBe(0);
    expect(frequencyCount(['x']).get('x')).toBe(1);
    expect(frequencyCount(['z', 'z', 'z', 'z', 'z']).get('z')).toBe(5);
    expect(frequencyCount(['', '']).get('')).toBe(2);
    // kunci khusus tidak bentrok dengan properti objek karena memakai Map
    expect(frequencyCount(['constructor', 'constructor']).get('constructor')).toBe(2);
  });
  it('acak vs hitung manual', () => {
    const rnd = lcg(2);
    for (let t = 0; t < 300; t++) {
      const items = Array.from(
        { length: Math.floor(rnd() * 13) },
        () => 'abcd'[Math.floor(rnd() * 4)]!,
      );
      const got = frequencyCount(items);
      for (const ch of 'abcd') {
        expect(got.get(ch) ?? 0).toBe(items.filter((x) => x === ch).length);
      }
    }
  });
});
