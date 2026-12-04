import { describe, expect, it } from 'vitest';
import { binarySearchFrames, lowerBound, BINARY_SEARCH_CODE } from './binarySearch';

const last = <T>(a: T[]): T => a[a.length - 1]!;

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('binarySearchFrames', () => {
  it('kasus acuan: [1, 3, 5, 7, 9, 11, 13], target 7 -> indeks 3', () => {
    const f = binarySearchFrames([1, 3, 5, 7, 9, 11, 13], 7);
    expect(last(f).vars?.hasil).toBe(3);
    expect(last(f).vars?.ketemu).toBe('ya');
    expect(last(f).state.cells[3]!.status).toBe('selesai');
    // lo=0,hi=7 mid=3 (7>=7 hi=3); mid=1 (3<7 lo=2); mid=2 (5<7 lo=3) -> 3 iterasi
    expect(f.filter((x) => x.question).length).toBe(3);
    expect(f.length).toBe(1 + 3 * 2 + 1);
  });

  it('tidak ada: menunjuk posisi sisip dan menyatakan tidak ketemu', () => {
    const f = binarySearchFrames([1, 3, 5, 7], 4);
    expect(last(f).vars?.hasil).toBe(2);
    expect(last(f).vars?.ketemu).toBe('tidak');
    expect(last(f).state.cells[2]!.status).toBe('kandidat');
  });

  it('target lebih besar dari semua: posisi sisip = n, tidak ada sel yang ditandai', () => {
    const f = binarySearchFrames([1, 2, 3], 10);
    expect(last(f).vars?.hasil).toBe(3);
    expect(last(f).state.cells.every((c) => c.status === 'buang')).toBe(true);
  });

  it('target lebih kecil dari semua: hasil 0', () => {
    const f = binarySearchFrames([5, 6, 7], -1);
    expect(last(f).vars?.hasil).toBe(0);
    expect(last(f).vars?.ketemu).toBe('tidak');
  });

  it('duplikat: yang ditemukan adalah kemunculan PERTAMA', () => {
    const f = binarySearchFrames([2, 4, 4, 4, 4, 9], 4);
    expect(last(f).vars?.hasil).toBe(1);
    expect(last(f).state.cells[1]!.status).toBe('selesai');
  });

  it('array kosong dan satu elemen', () => {
    const empty = binarySearchFrames([], 5);
    expect(empty).toHaveLength(1);
    expect(last(empty).vars?.hasil).toBe(0);
    expect(last(binarySearchFrames([5], 5)).vars?.hasil).toBe(0);
    expect(last(binarySearchFrames([5], 6)).vars?.hasil).toBe(1);
  });

  it('jumlah frame logaritmik dan tiap frame punya pesan', () => {
    const arr = Array.from({ length: 20 }, (_, i) => i * 3);
    const f = binarySearchFrames(arr, 37);
    // paling banyak ceil(log2(21)) = 5 iterasi, 2 frame tiap iterasi, + frame awal dan akhir
    expect(f.length).toBeLessThanOrEqual(2 + 5 * 2);
    for (const x of f) expect(x.message.length).toBeGreaterThan(5);
  });

  it('jawaban frame terakhir sama dengan lowerBound pada input acak', () => {
    const rnd = lcg(33);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 400; t++) {
      const arr = Array.from({ length: int(0, 20) }, () => int(-10, 10)).sort((a, b) => a - b);
      const target = int(-12, 12);
      const f = binarySearchFrames(arr, target);
      expect(last(f).vars?.hasil).toBe(lowerBound(arr, target));
      const idx = arr.findIndex((x) => x >= target);
      expect(lowerBound(arr, target)).toBe(idx === -1 ? arr.length : idx);
    }
  });

  it('kunci "Tebak dulu" benar untuk tiap pertanyaan', () => {
    const arr = [1, 3, 5, 7, 9, 11, 13];
    for (const fr of binarySearchFrames(arr, 8)) {
      if (!fr.question) continue;
      const mid = fr.state.cells.findIndex((c) => c.status === 'banding');
      expect(fr.question.answer).toBe(arr[mid]! >= 8 ? 1 : 0);
    }
  });

  it('nomor baris frame ada di kode', () => {
    for (const fr of binarySearchFrames([1, 2, 3, 4, 5], 4)) {
      expect(fr.line).toBeGreaterThanOrEqual(1);
      expect(fr.line).toBeLessThanOrEqual(BINARY_SEARCH_CODE.length);
    }
  });
});
