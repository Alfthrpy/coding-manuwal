import { describe, expect, it } from 'vitest';
import { longestUniqueLength, slidingWindowFrames, SLIDING_WINDOW_CODE } from './slidingWindow';

const last = <T>(a: T[]): T => a[a.length - 1]!;

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function brute(s: string): number {
  let best = 0;
  for (let i = 0; i < s.length; i++)
    for (let j = i; j < s.length; j++)
      if (new Set(s.slice(i, j + 1)).size === j - i + 1) best = Math.max(best, j - i + 1);
  return best;
}

describe('slidingWindowFrames', () => {
  it('"abcabcbb" -> 3, window terbaik "abc"', () => {
    const f = slidingWindowFrames('abcabcbb');
    expect(last(f).vars?.hasil).toBe(3);
    expect(last(f).state.range).toEqual([0, 2]);
    expect(
      last(f)
        .state.cells.slice(0, 3)
        .every((c) => c.status === 'selesai'),
    ).toBe(true);
  });

  it('edge case: kosong, satu karakter, semua sama, semua unik', () => {
    expect(slidingWindowFrames('')).toHaveLength(1);
    expect(last(slidingWindowFrames('a')).vars?.hasil).toBe(1);
    expect(last(slidingWindowFrames('aaaa')).vars?.hasil).toBe(1);
    expect(last(slidingWindowFrames('abcd')).vars?.hasil).toBe(4);
  });

  it('acak vs brute force (dan vs longestUniqueLength)', () => {
    const rnd = lcg(31);
    for (let t = 0; t < 300; t++) {
      const len = Math.floor(rnd() * 12);
      const s = Array.from({ length: len }, () => 'abcd'[Math.floor(rnd() * 4)]!).join('');
      expect(longestUniqueLength(s)).toBe(brute(s));
      const f = slidingWindowFrames(s);
      expect(len === 0 ? 0 : last(f).vars?.hasil).toBe(brute(s));
    }
  });

  it('invarian: L tidak mundur, window valid di frame "update best", tiap frame punya pesan', () => {
    const s = 'pwwkewabca';
    let prevL = 0;
    for (const fr of slidingWindowFrames(s)) {
      expect(fr.message.length).toBeGreaterThan(5);
      const { L, R } = fr.state.pointers;
      if (L !== undefined) {
        expect(L).toBeGreaterThanOrEqual(prevL);
        prevL = L;
        if (fr.line === 9) {
          const w = s.slice(L, R! + 1);
          expect(new Set(w).size).toBe(w.length);
        }
      }
    }
  });

  it('jawaban pertanyaan konsisten dan peta frekuensi sesuai window', () => {
    const s = 'abcabcbb';
    const f = slidingWindowFrames(s);
    f.forEach((fr, i) => {
      if (fr.question) {
        const next = f[i + 1]!;
        const shrinks = next.line === 7;
        expect(fr.question.answer).toBe(shrinks ? 1 : 0);
      }
      if (fr.line === 9) {
        const { L, R } = fr.state.pointers;
        const total = fr.state.freq.reduce((a, [, c]) => a + c, 0);
        expect(total).toBe(R! - L! + 1);
      }
    });
  });

  it('nomor baris merujuk ke kode yang ada', () => {
    for (const fr of slidingWindowFrames('abca')) {
      expect(fr.line).toBeGreaterThanOrEqual(1);
      expect(fr.line).toBeLessThanOrEqual(SLIDING_WINDOW_CODE.length);
    }
  });
});
