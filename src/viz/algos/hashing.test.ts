import { describe, expect, it } from 'vitest';
import { HASH_SIZE, hashKey, hashTableFrames, twoSumFrames } from './hashing';

const last = <T>(a: T[]): T => a[a.length - 1]!;

describe('hashTableFrames', () => {
  it('hashKey stabil dan dalam rentang', () => {
    for (const k of ['a', 'abc', 'zzzz', '']) {
      const h = hashKey(k);
      expect(h).toBeGreaterThanOrEqual(0);
      expect(h).toBeLessThan(HASH_SIZE);
      expect(hashKey(k)).toBe(h);
    }
  });
  it('semua kunci masuk dan tabrakan dihitung (kunci anagram selalu bertabrakan)', () => {
    const f = hashTableFrames(['abc', 'cab', 'bca'], 'xyz');
    const final = last(f).state.buckets.flat().sort();
    expect(final).toEqual(['abc', 'bca', 'cab']);
    expect(last(f).vars?.tabrakan).toBe(2);
  });
  it('pencarian menemukan kunci yang ada dan menolak yang tidak ada', () => {
    const f = hashTableFrames(['aa', 'bb'], 'qq');
    expect(f.some((x) => x.state.found === true)).toBe(true);
    expect(f.some((x) => x.state.found === false)).toBe(true);
  });
  it('tanpa kunci tetap aman', () => {
    expect(hashTableFrames([], 'a').length).toBeGreaterThan(1);
  });
});

describe('twoSumFrames', () => {
  const brute = (a: number[], t: number) => {
    for (let i = 0; i < a.length; i++)
      for (let j = i + 1; j < a.length; j++) if (a[i]! + a[j]! === t) return [i, j];
    return null;
  };
  it('cocok dengan brute force pada input acak kecil', () => {
    let s = 11;
    const r = (m: number) => (s = (s * 1103515245 + 12345) & 0x7fffffff) % m;
    for (let t = 0; t < 200; t++) {
      const a = Array.from({ length: r(8) }, () => r(9) - 3);
      const target = r(12) - 3;
      const f = twoSumFrames(a, target);
      const ans = last(f).vars?.jawaban;
      const b = brute(a, target);
      if (b === null) expect(ans).toBe('tidak ada');
      else {
        const [i, j] = JSON.parse(String(ans)) as [number, number];
        expect(a[i]! + a[j]!).toBe(target);
        expect(i).not.toBe(j);
      }
    }
  });
  it('[2,7,11,15] target 9 -> [0, 1]', () => {
    expect(last(twoSumFrames([2, 7, 11, 15], 9)).vars?.jawaban).toBe('[0, 1]');
  });
  it('elemen yang sama tidak dipakai dua kali: [3] target 6', () => {
    expect(last(twoSumFrames([3], 6)).vars?.jawaban).toBe('tidak ada');
  });
});
