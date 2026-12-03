/**
 * Two pointers: cari dua angka di array terurut naik yang jumlahnya = target.
 * Fungsi murni penghasil frame; UI di src/components/viz/TwoPointersViz.tsx.
 * Viz acuan untuk semua lane (docs/LESSON_TEMPLATE.mdx).
 */
import type { ArrayData, Cell, Frame, Status } from '../types';

export type TwoPointersFrame = Frame<ArrayData>;

/** Kode di panel Detail; `line` pada frame merujuk nomor baris di sini (1-based). */
export const TWO_POINTERS_CODE = [
  'def pair_sum_sorted(nums, target):',
  '    l, r = 0, len(nums) - 1',
  '    while l < r:',
  '        s = nums[l] + nums[r]',
  '        if s == target:',
  '            return [l, r]',
  '        if s < target:',
  '            l += 1',
  '        else:',
  '            r -= 1',
  '    return []',
] as const;

/** Jawaban tanpa frame (pembanding di test). */
export function findPair(arr: number[], target: number): [number, number] | null {
  let l = 0;
  let r = arr.length - 1;
  while (l < r) {
    const s = arr[l]! + arr[r]!;
    if (s === target) return [l, r];
    if (s < target) l++;
    else r--;
  }
  return null;
}

/** Sel di luar [lo, hi] otomatis `buang`, kecuali ditimpa `special`. */
function cells(
  arr: number[],
  lo: number,
  hi: number,
  special: Record<number, Status> = {},
): Cell[] {
  return arr.map((v, i) => {
    const status = special[i] ?? (i < lo || i > hi ? 'buang' : undefined);
    return status ? { v, status } : { v };
  });
}

export function twoPointersFrames(arr: number[], target: number): TwoPointersFrame[] {
  const n = arr.length;
  const frames: TwoPointersFrame[] = [];

  if (n < 2) {
    frames.push({
      state: { cells: cells(arr, 0, -1), pointers: {}, range: null },
      message:
        n === 0
          ? 'Array kosong, jadi tidak ada pasangan yang bisa dicek.'
          : 'Hanya ada satu angka. Pasangan butuh dua angka di posisi berbeda, jadi tidak ada jawaban.',
      line: 11,
      vars: { target, hasil: 'tidak ada' },
    });
    return frames;
  }

  let l = 0;
  let r = n - 1;
  frames.push({
    state: { cells: cells(arr, l, r), pointers: { L: l, R: r }, range: [l, r], moved: ['L', 'R'] },
    message: `Array sudah terurut. L di ujung kiri, R di ujung kanan. Cari dua angka yang jumlahnya ${target}.`,
    line: 2,
    vars: { L: l, R: r, target },
  });

  while (l < r) {
    const a = arr[l]!;
    const b = arr[r]!;
    const s = a + b;
    const rel = s === target ? 'sama dengan' : s > target ? 'lebih besar dari' : 'lebih kecil dari';

    if (s === target) {
      frames.push({
        state: {
          cells: cells(arr, l, r, { [l]: 'selesai', [r]: 'selesai' }),
          pointers: { L: l, R: r },
          range: [l, r],
        },
        message: `${a} + ${b} = ${s}, sama dengan target ${target}. Ketemu: indeks ${l} dan ${r}.`,
        line: 6,
        vars: { L: l, R: r, jumlah: s, target, hasil: `[${l}, ${r}]` },
      });
      return frames;
    }

    const advanceL = s < target;
    frames.push({
      state: {
        cells: cells(arr, l, r, { [l]: 'banding', [r]: 'banding' }),
        pointers: { L: l, R: r },
        range: [l, r],
      },
      message: `${a} + ${b} = ${s}, ${rel} target ${target}.`,
      line: 4,
      vars: { L: l, R: r, jumlah: s, target },
      question: {
        text: 'Pointer mana yang bergerak?',
        options: ['L maju ke kanan', 'R mundur ke kiri'],
        answer: advanceL ? 0 : 1,
        why: advanceL
          ? `Jumlah terlalu kecil. ${a} di L sudah yang terkecil di rentang ini dan tidak punya pasangan yang cukup besar, jadi dibuang dan L maju.`
          : `Jumlah terlalu besar. ${b} di R sudah yang terbesar di rentang ini dan tidak punya pasangan yang cukup kecil, jadi dibuang dan R mundur.`,
      },
    });

    const gone = advanceL ? l : r;
    if (advanceL) l++;
    else r--;
    frames.push({
      state: {
        cells: cells(arr, l, r, {
          [gone]: 'buang',
          ...(l < r ? { [advanceL ? l : r]: 'aktif' } : {}),
        }),
        pointers: { L: l, R: r },
        moved: [advanceL ? 'L' : 'R'],
        range: l < r ? [l, r] : null,
      },
      message: advanceL
        ? `Terlalu kecil: ${arr[gone]} tidak mungkin punya pasangan, buang. L maju.`
        : `Terlalu besar: ${arr[gone]} tidak mungkin punya pasangan, buang. R mundur.`,
      line: advanceL ? 8 : 10,
      vars: { L: l, R: r, jumlah: s, target },
    });
  }

  frames.push({
    state: { cells: cells(arr, 0, -1), pointers: { L: l, R: r }, range: null },
    message:
      'L dan R bertemu. Semua angka sudah dibuang, jadi tidak ada pasangan yang jumlahnya target.',
    line: 11,
    vars: { L: l, R: r, target, hasil: 'tidak ada' },
  });
  return frames;
}
