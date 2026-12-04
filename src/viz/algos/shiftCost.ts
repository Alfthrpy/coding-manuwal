/**
 * Viz f0-02: biaya nyata menghapus elemen depan. list.pop(0) menggeser SEMUA elemen sisanya (O(n));
 * pop() dari belakang tidak menggeser apa pun (O(1)); deque.popleft() hanya memajukan penunjuk kepala (O(1)).
 */
import type { ArrayData, Cell, Frame } from '../types';

export type ShiftMode = 'pop0' | 'popEnd' | 'deque';
export type ShiftFrame = Frame<ArrayData>;
export const SHIFT_MAX = 12;
export const SHIFT_POPS = 3;

export const SHIFT_CODE: Record<ShiftMode, readonly string[]> = {
  pop0: ['a.pop(0)', '# CPython: memmove semua elemen', '# sisa satu slot ke kiri'],
  popEnd: ['a.pop()', '# kurangi panjang list satu', '# tidak ada elemen yang bergerak'],
  deque: ['d.popleft()', '# head += 1  (penunjuk maju)', '# tidak ada elemen yang bergerak'],
};

const label = (n: number) => String.fromCharCode(97 + (n % 26));

export function shiftFrames(n: number, mode: ShiftMode): ShiftFrame[] {
  const f: ShiftFrame[] = [];
  const items: (string | null)[] = Array.from({ length: n }, (_, i) => label(i));
  let moves = 0;
  const cells = (st: Record<number, Cell['status']> = {}): Cell[] =>
    items.map((v, i) => ({ v: v ?? '', ...(st[i] ? { status: st[i] } : {}) }));
  const vars = (extra: Record<string, unknown> = {}) => ({ 'elemen dipindah': moves, ...extra });
  let head = 0;
  f.push({
    state: { cells: cells(), pointers: mode === 'deque' ? { head: 0 } : {} },
    message: `Antrean berisi ${n} elemen di memori yang berurutan. Kita akan menghapus elemen terdepan ${SHIFT_POPS} kali dan menghitung berapa elemen yang harus bergerak.`,
    line: 1,
    vars: vars(),
  });
  for (let p = 0; p < SHIFT_POPS && head + (mode === 'deque' ? 0 : 0) < n; p++) {
    const alive = items.filter((v) => v !== null).length;
    if (alive === 0) break;
    if (mode === 'pop0') {
      items[0] = null;
      f.push({
        state: { cells: cells({ 0: 'buang' }), pointers: {} },
        message: `Hapus elemen paling depan. Sekarang ada lubang di indeks 0, tetapi list harus tetap rapat mulai dari indeks 0.`,
        line: 1,
        vars: vars({ 'pop ke': p + 1 }),
      });
      for (let k = 1; k < n; k++) {
        if (items[k] === null) break;
        items[k - 1] = items[k]!;
        items[k] = null;
        moves++;
        f.push({
          state: { cells: cells({ [k - 1]: 'aktif', [k]: 'banding' }), pointers: {} },
          message: `Pindahkan elemen dari indeks ${k} ke ${k - 1}. Total sudah ${moves} elemen bergerak.`,
          line: 2,
          vars: vars({ 'pop ke': p + 1 }),
        });
      }
      f.push({
        state: { cells: cells(), pointers: {} },
        message: `Pop ke-${p + 1} selesai. Satu penghapusan menggeser ${alive - 1} elemen: pekerjaannya sebanding dengan panjang list, O(n).`,
        line: 3,
        vars: vars({ 'pop ke': p + 1 }),
      });
    } else if (mode === 'popEnd') {
      const idx = items.map((v) => v !== null).lastIndexOf(true);
      items[idx] = null;
      f.push({
        state: { cells: cells({ [idx]: 'buang' }), pointers: {} },
        message: `Hapus elemen paling belakang. Tidak ada lubang di tengah, jadi tidak ada elemen yang perlu bergerak. Total tetap ${moves}.`,
        line: 2,
        vars: vars({ 'pop ke': p + 1 }),
      });
    } else {
      items[head] = null;
      f.push({
        state: { cells: cells({ [head]: 'buang' }), pointers: { head: Math.min(head + 1, n - 1) } },
        message: `deque tidak menggeser data: ia cukup memajukan penunjuk head ke indeks ${head + 1}. Lubang di depan dibiarkan (dipakai ulang secara melingkar). Total tetap ${moves}.`,
        line: 2,
        vars: vars({ 'pop ke': p + 1, head: head + 1 }),
      });
      head++;
    }
  }
  f.push({
    state: { cells: cells(), pointers: mode === 'deque' ? { head: Math.min(head, n - 1) } : {} },
    message:
      mode === 'pop0'
        ? `Total ${moves} perpindahan untuk ${SHIFT_POPS} pop. Untuk n = 100.000 dan 100.000 pop, itu sekitar 5 miliar perpindahan: Time Limit Exceeded.`
        : `Total ${moves} perpindahan untuk ${SHIFT_POPS} penghapusan. Biaya per operasi tidak bergantung pada n.`,
    line: 3,
    vars: vars(),
  });
  return f;
}
