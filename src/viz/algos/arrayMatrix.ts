/** Viz f1-01: tiga trik in-place: rotasi array (3x reverse), rotasi matrix 90° (transpose + balik baris), spiral (4 batas). */
import type { ArrayData, Cell, Frame, GridData, Status } from '../types';

export const AM_ROTATE_MAX = 10;
export const AM_MATRIX_MAX = 5;

export const ROTATE_CODE = [
  'def rotate(a, k):',
  '    n = len(a); k %= n',
  '    reverse(a, 0, n - 1)',
  '    reverse(a, 0, k - 1)',
  '    reverse(a, k, n - 1)',
] as const;
export const MATRIX_CODE = [
  'def rotate_matrix(m):',
  '    n = len(m)',
  '    for i in range(n):',
  '        for j in range(i + 1, n):',
  '            m[i][j], m[j][i] = m[j][i], m[i][j]   # transpose',
  '    for row in m:',
  '        row.reverse()                              # balik tiap baris',
] as const;
export const SPIRAL_CODE = [
  'top, bottom, left, right = 0, R - 1, 0, C - 1',
  'while top <= bottom and left <= right:',
  '    kiri -> kanan di baris top;     top += 1',
  '    atas -> bawah di kolom right;   right -= 1',
  '    kanan -> kiri di baris bottom;  bottom -= 1',
  '    bawah -> atas di kolom left;    left += 1',
] as const;

export function rotateFrames(nums: number[], k0: number): Frame<ArrayData>[] {
  const a = [...nums];
  const n = a.length;
  const f: Frame<ArrayData>[] = [];
  const cells = (st: Record<number, Status> = {}): Cell[] =>
    a.map((v, i) => (st[i] ? { v, status: st[i] } : { v }));
  if (n === 0)
    return [
      { state: { cells: [], pointers: {} }, message: 'Array kosong, tidak ada yang diputar.' },
    ];
  const k = ((k0 % n) + n) % n;
  f.push({
    state: { cells: cells(), pointers: {} },
    message: `Putar kanan ${k0} langkah. Efektifnya k = ${k0} mod ${n} = ${k}, karena memutar n kali kembali ke awal. Rencana: balik semua, lalu balik ${k} pertama, lalu balik sisanya.`,
    line: 2,
    vars: { n, k },
  });
  const rev = (lo: number, hi: number, line: number, name: string) => {
    if (lo >= hi) {
      f.push({
        state: { cells: cells(), pointers: {}, range: lo === hi ? [lo, hi] : null },
        message: `${name}: panjang ${Math.max(0, hi - lo + 1)}, tidak ada yang ditukar.`,
        line,
        vars: { n, k },
      });
      return;
    }
    for (let l = lo, r = hi; l < r; l++, r--) {
      f.push({
        state: {
          cells: cells({ [l]: 'banding', [r]: 'banding' }),
          pointers: { l, r },
          range: [lo, hi],
        },
        message: `${name}: tukar indeks ${l} (${a[l]}) dengan indeks ${r} (${a[r]}).`,
        line,
        vars: { n, k },
      });
      [a[l], a[r]] = [a[r]!, a[l]!];
    }
    f.push({
      state: {
        cells: cells(
          Object.fromEntries(
            Array.from({ length: hi - lo + 1 }, (_, t) => [lo + t, 'kandidat']),
          ) as Record<number, Status>,
        ),
        pointers: {},
        range: [lo, hi],
      },
      message: `${name} selesai: bagian [${lo}..${hi}] sudah terbalik.`,
      line,
      vars: { n, k },
    });
  };
  rev(0, n - 1, 3, 'Balik semua');
  rev(0, k - 1, 4, `Balik ${k} pertama`);
  rev(k, n - 1, 5, 'Balik sisanya');
  f.push({
    state: {
      cells: cells(Object.fromEntries(a.map((_, i) => [i, 'selesai'])) as Record<number, Status>),
      pointers: {},
    },
    message: `Selesai: ${k} elemen terakhir pindah ke depan, urutannya tetap. Hanya O(1) memori tambahan dan 2n penulisan.`,
    line: 5,
    vars: { n, k },
  });
  return f;
}

const gridOf = (m: number[][], st: Record<string, Status> = {}): GridData => ({
  cells: m.map((row, r) =>
    row.map((v, c) => ({ v, ...(st[`${r},${c}`] ? { status: st[`${r},${c}`] } : {}) })),
  ),
});

export function matrixFrames(n: number): Frame<GridData>[] {
  const m = Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => r * n + c + 1));
  const f: Frame<GridData>[] = [];
  f.push({
    state: gridOf(m),
    message: `Putar matrix ${n}×${n} sebesar 90° searah jarum jam, tanpa matrix baru. Dua langkah: transpose (tukar sumbu), lalu balik tiap baris.`,
    line: 1,
    vars: { n },
  });
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      f.push({
        state: gridOf(m, { [`${i},${j}`]: 'banding', [`${j},${i}`]: 'banding' }),
        message: `Transpose: tukar m[${i}][${j}] = ${m[i]![j]} dengan m[${j}][${i}] = ${m[j]![i]}. Hanya sisi atas diagonal agar tiap pasangan ditukar sekali.`,
        line: 5,
        vars: { i, j },
      });
      [m[i]![j], m[j]![i]] = [m[j]![i]!, m[i]![j]!];
    }
  }
  f.push({
    state: gridOf(m),
    message:
      'Transpose selesai: baris menjadi kolom. Ini belum rotasi; kolom kiri-kanan masih terbalik.',
    line: 5,
    vars: { n },
  });
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < Math.floor(n / 2); c++) {
      const d = n - 1 - c;
      f.push({
        state: gridOf(m, { [`${r},${c}`]: 'banding', [`${r},${d}`]: 'banding' }),
        message: `Balik baris ${r}: tukar kolom ${c} (${m[r]![c]}) dengan kolom ${d} (${m[r]![d]}).`,
        line: 7,
        vars: { r, c },
      });
      [m[r]![c], m[r]![d]] = [m[r]![d]!, m[r]![c]!];
    }
  }
  const all = Object.fromEntries(
    m.flatMap((row, r) => row.map((_, c) => [`${r},${c}`, 'selesai' as Status])),
  );
  f.push({
    state: gridOf(m, all),
    message:
      'Selesai. Elemen yang tadinya di kolom kiri bawah kini ada di baris atas: rotasi 90° searah jarum jam. Biaya O(n²), memori tambahan O(1).',
    line: 7,
    vars: { n },
  });
  return f;
}

export function spiralFrames(rows: number, cols: number): Frame<GridData & { order: number[] }>[] {
  const m = Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => r * cols + c + 1),
  );
  const f: Frame<GridData & { order: number[] }>[] = [];
  const visited = new Set<string>();
  const order: number[] = [];
  const snap = (cur?: string): GridData & { order: number[] } => ({
    cells: m.map((row, r) =>
      row.map((v, c) => {
        const key = `${r},${c}`;
        const status: Status | undefined =
          key === cur ? 'aktif' : visited.has(key) ? 'selesai' : undefined;
        return { v, ...(status ? { status } : {}) };
      }),
    ),
    order: [...order],
  });
  let top = 0,
    bottom = rows - 1,
    left = 0,
    right = cols - 1;
  f.push({
    state: snap(),
    message: `Empat batas (top, bottom, left, right) membungkus area yang belum dikunjungi. Tiap sisi dilewati lalu batasnya dipersempit.`,
    line: 1,
    vars: { top, bottom, left, right },
  });
  const visit = (r: number, c: number, msg: string, line: number) => {
    visited.add(`${r},${c}`);
    order.push(m[r]![c]!);
    f.push({ state: snap(`${r},${c}`), message: msg, line, vars: { top, bottom, left, right } });
  };
  while (top <= bottom && left <= right) {
    for (let c = left; c <= right; c++) visit(top, c, `Ke kanan di baris ${top}.`, 3);
    top++;
    for (let r = top; r <= bottom; r++) visit(r, right, `Ke bawah di kolom ${right}.`, 4);
    right--;
    if (top <= bottom) {
      for (let c = right; c >= left; c--) visit(bottom, c, `Ke kiri di baris ${bottom}.`, 5);
      bottom--;
    }
    if (left <= right) {
      for (let r = bottom; r >= top; r--) visit(r, left, `Ke atas di kolom ${left}.`, 6);
      left++;
    }
  }
  f.push({
    state: snap(),
    message: `Selesai: ${order.length} sel dikunjungi, tiap sel tepat sekali. Pemeriksaan top <= bottom dan left <= right mencegah baris/kolom tunggal terhitung dua kali.`,
    line: 2,
    vars: { top, bottom, left, right },
  });
  return f;
}
