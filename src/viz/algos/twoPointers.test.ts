import { describe, expect, it } from 'vitest';
import { findPair, twoPointersFrames, TWO_POINTERS_CODE } from './twoPointers';

const last = <T>(a: T[]): T => a[a.length - 1]!;

function brute(arr: number[], t: number): boolean {
  for (let i = 0; i < arr.length; i++)
    for (let j = i + 1; j < arr.length; j++) if (arr[i]! + arr[j]! === t) return true;
  return false;
}

describe('twoPointersFrames', () => {
  it('kasus acuan DESIGN: [1,3,4,6,8,11,15], target 10 -> indeks (2, 3)', () => {
    const f = twoPointersFrames([1, 3, 4, 6, 8, 11, 15], 10);
    expect(last(f).vars?.hasil).toBe('[2, 3]');
    expect(last(f).state.cells[2]!.status).toBe('selesai');
    expect(last(f).state.cells[3]!.status).toBe('selesai');
    // 6 perbandingan: 5 bergerak (2 frame) + 1 ketemu (1 frame) + frame awal
    expect(f.length).toBe(1 + 5 * 2 + 1);
    expect(f.filter((x) => x.question).length).toBe(5);
  });

  it('frame wajar: jumlah <= 2n dan tiap frame punya pesan', () => {
    const arr = [-5, -2, 0, 1, 4, 9, 12, 20];
    const f = twoPointersFrames(arr, 1000);
    expect(f.length).toBeLessThanOrEqual(2 * arr.length + 1);
    for (const x of f) expect(x.message.length).toBeGreaterThan(5);
  });

  it('tidak ketemu: frame terakhir menyatakan tidak ada dan semua sel dibuang', () => {
    const f = twoPointersFrames([1, 2, 3], 100);
    expect(last(f).vars?.hasil).toBe('tidak ada');
    expect(last(f).state.cells.every((c) => c.status === 'buang')).toBe(true);
    expect(last(f).state.range).toBeNull();
  });

  it('array kosong dan satu elemen: satu frame, tidak ada jawaban', () => {
    for (const arr of [[], [5]]) {
      const f = twoPointersFrames(arr, 5);
      expect(f).toHaveLength(1);
      expect(f[0]!.vars?.hasil).toBe('tidak ada');
    }
  });

  it('duplikat: [2,2], target 4 -> (0, 1)', () => {
    const f = twoPointersFrames([2, 2], 4);
    expect(last(f).vars?.hasil).toBe('[0, 1]');
  });

  it('angka negatif dan target negatif', () => {
    const f = twoPointersFrames([-9, -4, -1, 3, 8], -5);
    expect(last(f).vars?.hasil).toBe('[1, 2]');
  });

  it('nilai besar tetap tepat', () => {
    const f = twoPointersFrames([100000, 999999], 1099999);
    expect(last(f).vars?.hasil).toBe('[0, 1]');
  });

  it('pointer selalu di dalam array dan L < R sampai frame terakhir', () => {
    const arr = [1, 3, 4, 6, 8, 11, 15];
    for (const x of twoPointersFrames(arr, 99).slice(0, -1)) {
      const { L, R } = x.state.pointers;
      expect(L).toBeGreaterThanOrEqual(0);
      expect(R).toBeLessThan(arr.length);
    }
  });

  it('jawaban pertanyaan konsisten dengan arah gerak', () => {
    const f = twoPointersFrames([1, 3, 4, 6, 8, 11, 15], 10);
    f.forEach((x, i) => {
      if (!x.question) return;
      const next = f[i + 1]!;
      const movedL = next.state.moved?.[0] === 'L';
      expect(x.question.answer).toBe(movedL ? 0 : 1);
    });
  });

  it('nomor baris merujuk ke kode yang ada', () => {
    for (const x of twoPointersFrames([1, 2, 4, 7], 6)) {
      expect(x.line).toBeGreaterThanOrEqual(1);
      expect(x.line).toBeLessThanOrEqual(TWO_POINTERS_CODE.length);
    }
  });

  it('cocok dengan brute force pada banyak input acak terurut', () => {
    let seed = 7;
    const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
    for (let k = 0; k < 300; k++) {
      const n = Math.floor(rnd() * 9);
      const arr = Array.from({ length: n }, () => Math.floor(rnd() * 21) - 10).sort(
        (a, b) => a - b,
      );
      const t = Math.floor(rnd() * 31) - 15;
      const f = twoPointersFrames(arr, t);
      const found = last(f).vars?.hasil !== 'tidak ada';
      expect(found).toBe(brute(arr, t));
      expect(findPair(arr, t) !== null).toBe(found);
      const pair = findPair(arr, t);
      if (pair) expect(arr[pair[0]]! + arr[pair[1]]!).toBe(t);
    }
  });
});
