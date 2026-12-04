import { describe, expect, it } from 'vitest';
import { sortFrames, type SortMode } from './sorting';

const modes: SortMode[] = ['insertion', 'merge', 'quick'];
let seed = 7;
const rnd = (m: number) => {
  seed = (seed * 1103515245 + 12345) & 0x7fffffff;
  return seed % m;
};
const last = <T>(a: T[]): T => a[a.length - 1]!;
const values = (f: ReturnType<typeof sortFrames>[number]) => f.state.bars.map((b) => b.v);

describe('sortFrames', () => {
  it.each(modes)(
    '%s: frame terakhir terurut dan semua batang selesai (acak vs sort bawaan)',
    (mode) => {
      for (let t = 0; t < 120; t++) {
        const n = rnd(11);
        const arr = Array.from({ length: n }, () => rnd(9) + 1);
        const f = sortFrames(arr, mode);
        expect(values(last(f))).toEqual([...arr].sort((x, y) => x - y));
        expect(last(f).state.bars.every((b) => b.status === 'selesai')).toBe(true);
        for (const fr of f) expect(fr.message.length).toBeGreaterThan(5);
      }
    },
  );

  it.each(modes)(
    '%s: multiset nilai tidak berubah di tiap frame (tidak ada nilai hilang)',
    (mode) => {
      const arr = [5, 2, 8, 2, 9, 1, 5];
      const want = [...arr].sort((x, y) => x - y);
      for (const fr of sortFrames(arr, mode)) {
        expect([...values(fr)].sort((x, y) => x - y)).toEqual(want);
      }
    },
  );

  it.each(modes)('%s: kosong dan satu elemen aman', (mode) => {
    expect(values(last(sortFrames([], mode)))).toEqual([]);
    expect(values(last(sortFrames([4], mode)))).toEqual([4]);
  });

  it('insertion pada input terbalik n=6 butuh 15 geseran (n(n-1)/2)', () => {
    const f = sortFrames([6, 5, 4, 3, 2, 1], 'insertion');
    expect(last(f).vars?.geseran).toBe(15);
  });

  it('insertion pada input sudah terurut hanya n-1 perbandingan', () => {
    const f = sortFrames([1, 2, 3, 4, 5, 6], 'insertion');
    expect(last(f).vars?.perbandingan).toBe(5);
    expect(last(f).vars?.geseran).toBe(0);
  });

  it('merge: perbandingan <= n*ceil(log2 n); jauh lebih sedikit dari insertion pada input terbalik', () => {
    const arr = [12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
    const m = last(sortFrames(arr, 'merge')).vars?.perbandingan as number;
    const i = last(sortFrames(arr, 'insertion')).vars?.perbandingan as number;
    expect(m).toBeLessThanOrEqual(12 * 4);
    expect(m).toBeLessThan(i);
  });

  it('quick: pivot terakhir pada input terurut memberi n(n-1)/2 perbandingan (kasus terburuk)', () => {
    const f = sortFrames([1, 2, 3, 4, 5, 6, 7, 8], 'quick');
    expect(last(f).vars?.perbandingan).toBe(28);
  });

  it('merge: buffer ada saat penggabungan', () => {
    const f = sortFrames([3, 1, 2], 'merge');
    expect(f.some((x) => x.state.aux !== undefined)).toBe(true);
  });
});
