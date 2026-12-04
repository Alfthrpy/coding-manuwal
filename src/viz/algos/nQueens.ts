/**
 * Viz f3-03: N-Queens dengan backtracking dan pruning. Satu ratu per baris; kolom dan dua diagonal dicek.
 * Berhenti di solusi pertama; menghitung berapa percobaan dibanding n^n penempatan buta.
 */
import type { Frame, GridData, Status } from '../types';

export type QueensFrame = Frame<GridData>;
export const QUEENS_MIN = 4;
export const QUEENS_MAX = 6;

export const QUEENS_CODE = [
  'def place(r):',
  '    if r == n: return True                # semua ratu terpasang',
  '    for c in range(n):',
  '        if c in cols or r - c in d1 or r + c in d2: continue   # pruning',
  '        pasang(r, c)',
  '        if place(r + 1): return True',
  '        lepas(r, c)                        # backtrack',
  '    return False',
] as const;

export function queensFrames(n: number): QueensFrame[] {
  const f: QueensFrame[] = [];
  const queen: number[] = [];
  let tries = 0;
  let pruned = 0;
  let calls = 0;
  const grid = (st: Record<string, { s: Status; v?: string }> = {}): GridData => ({
    cells: Array.from({ length: n }, (_, r) =>
      Array.from({ length: n }, (_, c) => {
        const k = `${r},${c}`;
        if (st[k]) return { v: st[k]!.v ?? '', status: st[k]!.s };
        return queen[r] === c ? { v: '♛', status: 'kandidat' as Status } : { v: '' };
      }),
    ),
  });
  const vars = (extra: Record<string, unknown> = {}) => ({
    percobaan: tries,
    dipangkas: pruned,
    ...extra,
  });
  f.push({
    state: grid(),
    message: `Letakkan ${n} ratu di papan ${n}×${n} tanpa saling menyerang (baris, kolom, diagonal). Cara buta: ${n}^${n} = ${n ** n} penempatan. Backtracking: satu ratu per baris dan berhenti begitu ada konflik.`,
    line: 1,
    vars: vars({ n }),
  });
  const conflict = (r: number, c: number): string | null => {
    for (let i = 0; i < r; i++) {
      if (queen[i] === c) return `kolom ${c} sudah dipakai ratu di baris ${i}`;
      if (queen[i]! - i === c - r)
        return `diagonal "\\" yang sama dengan ratu di (${i}, ${queen[i]})`;
      if (queen[i]! + i === c + r)
        return `diagonal "/" yang sama dengan ratu di (${i}, ${queen[i]})`;
    }
    return null;
  };
  const place = (r: number): boolean => {
    calls++;
    if (r === n) return true;
    for (let c = 0; c < n; c++) {
      tries++;
      const why = conflict(r, c);
      if (why) {
        pruned++;
        f.push({
          state: grid({ [`${r},${c}`]: { s: 'banding', v: '✕' } }),
          message: `Coba (${r}, ${c}): konflik, ${why}. Cabang ini dipangkas; semua penempatan di bawahnya tidak perlu dicoba.`,
          line: 4,
          vars: vars({ baris: r, kolom: c }),
          question: {
            text: `Bolehkah ratu diletakkan di baris ${r}, kolom ${c}?`,
            options: ['Boleh', 'Tidak, konflik'],
            answer: 1,
            why: `Ada konflik: ${why}.`,
          },
        });
        continue;
      }
      queen[r] = c;
      f.push({
        state: grid({ [`${r},${c}`]: { s: 'aktif', v: '♛' } }),
        message: `Coba (${r}, ${c}): aman. Pasang ratu dan lanjut ke baris ${r + 1}.`,
        line: 5,
        vars: vars({ baris: r, kolom: c }),
        question: {
          text: `Bolehkah ratu diletakkan di baris ${r}, kolom ${c}?`,
          options: ['Boleh', 'Tidak, konflik'],
          answer: 0,
          why: 'Tidak ada ratu lain di kolom atau diagonal yang sama.',
        },
      });
      if (place(r + 1)) return true;
      queen.length = r;
      f.push({
        state: grid({ [`${r},${c}`]: { s: 'buang', v: '' } }),
        message: `Semua kolom di baris ${r + 1} gagal. BACKTRACK: lepas ratu di (${r}, ${c}) dan coba kolom berikutnya di baris ${r}.`,
        line: 7,
        vars: vars({ baris: r, kolom: c }),
      });
    }
    return false;
  };
  const ok = place(0);
  if (ok) {
    const all = Object.fromEntries(
      queen.map((c, r) => [`${r},${c}`, { s: 'selesai' as Status, v: '♛' }]),
    );
    f.push({
      state: grid(all),
      message: `Solusi pertama ditemukan setelah ${tries} percobaan (${pruned} dipangkas), jauh dari ${n ** n} penempatan buta. Pruning memotong cabang SEBELUM sempat tumbuh.`,
      line: 2,
      vars: vars({ solusi: queen.map((c, r) => `(${r},${c})`).join(' ') }),
    });
  } else {
    f.push({ state: grid(), message: `Tidak ada solusi untuk n = ${n}.`, vars: vars() });
  }
  return f;
}
