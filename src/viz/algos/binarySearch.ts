/**
 * Binary search (lower_bound, rentang setengah terbuka [lo, hi)): cari indeks pertama dengan nums[i] >= target.
 * Fungsi murni penghasil frame; UI di src/components/viz/BinarySearchViz.tsx.
 */
import type { ArrayData, Cell, Frame, Status } from '../types';

export type BinarySearchFrame = Frame<ArrayData>;

/** Kode di panel Detail; `line` pada frame merujuk nomor baris di sini (1-based). */
export const BINARY_SEARCH_CODE = [
  'def lower_bound(nums, target):',
  '    lo, hi = 0, len(nums)',
  '    while lo < hi:',
  '        mid = lo + (hi - lo) // 2',
  '        if nums[mid] >= target:',
  '            hi = mid',
  '        else:',
  '            lo = mid + 1',
  '    return lo',
] as const;

/** Jawaban tanpa frame (pembanding di test). */
export function lowerBound(nums: number[], target: number): number {
  let lo = 0;
  let hi = nums.length;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid]! >= target) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

/** Sel di luar [lo, hi) otomatis `buang`, kecuali ditimpa `special`. */
function cells(
  arr: number[],
  lo: number,
  hi: number,
  special: Record<number, Status> = {},
): Cell[] {
  return arr.map((v, i) => {
    const status = special[i] ?? (i < lo || i >= hi ? 'buang' : undefined);
    return status ? { v, status } : { v };
  });
}

const range = (lo: number, hi: number): [number, number] | null => (lo < hi ? [lo, hi - 1] : null);

export function binarySearchFrames(arr: number[], target: number): BinarySearchFrame[] {
  const n = arr.length;
  const frames: BinarySearchFrame[] = [];

  if (n === 0) {
    frames.push({
      state: { cells: [], pointers: {}, range: null },
      message:
        'Array kosong, jadi tidak ada yang bisa dicari. Posisi sisip untuk angka ini adalah 0.',
      line: 9,
      vars: { target, hasil: 0 },
    });
    return frames;
  }

  let lo = 0;
  let hi = n;
  frames.push({
    state: {
      cells: cells(arr, lo, hi),
      pointers: { lo, hi },
      range: range(lo, hi),
      moved: ['lo', 'hi'],
    },
    message: `Cari indeks pertama yang nilainya >= ${target}. lo di awal, hi di luar ujung kanan (indeks ${n}). Rentang yang masih mungkin: [lo, hi).`,
    line: 2,
    vars: { lo, hi, target },
  });

  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    const value = arr[mid]!;
    const big = value >= target;
    frames.push({
      state: {
        cells: cells(arr, lo, hi, { [mid]: 'banding' }),
        pointers: { lo, mid, hi },
        range: range(lo, hi),
        moved: ['mid'],
      },
      message: big
        ? `mid = ${mid}, nilainya ${value}. ${value} >= ${target}: mid bisa jadi jawaban, tapi mungkin ada yang lebih kiri.`
        : `mid = ${mid}, nilainya ${value}. ${value} < ${target}: mid dan semua di kirinya terlalu kecil.`,
      line: 5,
      vars: { lo, mid, hi, 'nums[mid]': value, target },
      question: {
        text: 'Bagian mana yang dibuang?',
        options: ['Kiri sampai mid (lo = mid + 1)', 'Kanan dari mid (hi = mid)'],
        answer: big ? 1 : 0,
        why: big
          ? `${value} sudah >= ${target}, jadi semua yang di kanan mid juga >= ${target} (array terurut) dan tidak mungkin jadi yang pertama. mid tetap disimpan karena bisa jadi jawaban: hi = mid.`
          : `${value} < ${target}, dan semua yang di kiri mid lebih kecil lagi. Tidak ada yang cocok di sana, jadi buang sampai mid: lo = mid + 1.`,
      },
    });

    if (big) hi = mid;
    else lo = mid + 1;
    frames.push({
      state: {
        cells: cells(arr, lo, hi),
        pointers: { lo, hi },
        range: range(lo, hi),
        moved: [big ? 'hi' : 'lo'],
      },
      message: big
        ? `hi pindah ke ${hi}. Indeks ${hi} sampai ${n - 1} dibuang.`
        : `lo pindah ke ${lo}. Indeks 0 sampai ${lo - 1} dibuang.`,
      line: big ? 6 : 8,
      vars: { lo, hi, target },
    });
  }

  const found = lo < n && arr[lo] === target;
  const special: Record<number, Status> = {};
  if (lo < n) special[lo] = found ? 'selesai' : 'kandidat';
  frames.push({
    state: { cells: cells(arr, 0, 0, special), pointers: { lo }, range: null, moved: [] },
    message: found
      ? `lo = hi = ${lo}. arr[${lo}] = ${target}: ketemu, ini kemunculan pertama.`
      : lo === n
        ? `lo = hi = ${lo}. Semua angka lebih kecil dari ${target}, jadi ${target} tidak ada. Posisi sisip: di akhir (${lo}).`
        : `lo = hi = ${lo}. arr[${lo}] = ${arr[lo]} bukan ${target}, jadi ${target} tidak ada. Posisi sisip yang menjaga urutan: ${lo}.`,
    line: 9,
    vars: { lo, hi, target, hasil: lo, ketemu: found ? 'ya' : 'tidak' },
  });
  return frames;
}
