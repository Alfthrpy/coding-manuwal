/**
 * Viz f1-05: prefix sum. Mode '1d': bangun P lalu jawab sum(l..r) = P[r+1] - P[l].
 * Mode '2d': inklusi-eksklusi di grid. Mode 'subk': Subarray Sum Equals K dengan hash map.
 */
import type { ArrayData, Cell, Frame, GridData, Status } from '../types';

export type PrefixMode = '1d' | '2d' | 'subk';
export const PREFIX_MAX = 10;

export const PREFIX_CODE: Record<PrefixMode, readonly string[]> = {
  '1d': [
    'P = [0] * (n + 1)',
    'for i in range(n):',
    '    P[i + 1] = P[i] + a[i]',
    '# query kapan saja:',
    'sum(l..r) = P[r + 1] - P[l]',
  ],
  '2d': [
    'P[i+1][j+1] = a[i][j] + P[i][j+1] + P[i+1][j] - P[i][j]',
    '# query persegi panjang (r1,c1)-(r2,c2):',
    'P[r2+1][c2+1] - P[r1][c2+1] - P[r2+1][c1] + P[r1][c1]',
  ],
  subk: [
    'count = {0: 1}; run = 0; ans = 0',
    'for x in a:',
    '    run += x',
    '    ans += count.get(run - k, 0)',
    '    count[run] = count.get(run, 0) + 1',
  ],
};

export type Prefix1dData = { a: ArrayData; p: ArrayData; eq: string };

export function prefix1dFrames(nums: number[], l: number, r: number): Frame<Prefix1dData>[] {
  const n = nums.length;
  const f: Frame<Prefix1dData>[] = [];
  const P: (number | null)[] = new Array<number | null>(n + 1).fill(null);
  P[0] = 0;
  const aCells = (st: Record<number, Status> = {}): Cell[] =>
    nums.map((v, i) => (st[i] ? { v, status: st[i] } : { v }));
  const pCells = (st: Record<number, Status> = {}): Cell[] =>
    P.map((v, i) => ({ v: v ?? '·', ...(st[i] ? { status: st[i] } : {}) }));
  const mk = (a: Record<number, Status>, p: Record<number, Status>, eq = ''): Prefix1dData => ({
    a: { cells: aCells(a), pointers: {} },
    p: { cells: pCells(p), pointers: {} },
    eq,
  });
  f.push({
    state: mk({}, { 0: 'aktif' }),
    message:
      'P[i] = jumlah i elemen pertama. P[0] = 0 (jumlah nol elemen). Kita isi P sekali, O(n), lalu setiap query jadi satu pengurangan.',
    line: 1,
    vars: { n },
  });
  for (let i = 0; i < n; i++) {
    P[i + 1] = P[i]! + nums[i]!;
    f.push({
      state: mk(
        { [i]: 'banding' },
        { [i]: 'banding', [i + 1]: 'aktif' },
        `P[${i + 1}] = P[${i}] + a[${i}] = ${P[i]} + ${nums[i]} = ${P[i + 1]}`,
      ),
      message: `P[${i + 1}] = P[${i}] + a[${i}] = ${P[i]} + ${nums[i]} = ${P[i + 1]}.`,
      line: 3,
      vars: { i },
    });
  }
  if (n > 0 && l >= 0 && r < n && l <= r) {
    const naive = r - l + 1;
    f.push({
      state: mk(
        Object.fromEntries(Array.from({ length: naive }, (_, t) => [l + t, 'kandidat'])) as Record<
          number,
          Status
        >,
        {},
        '',
      ),
      message: `Query sum(${l}..${r}). Tanpa prefix sum: jumlahkan ${naive} elemen, dan jumlahnya bertambah untuk query yang lebih panjang.`,
      line: 4,
      vars: { l, r },
    });
    f.push({
      state: mk(
        Object.fromEntries(Array.from({ length: naive }, (_, t) => [l + t, 'kandidat'])) as Record<
          number,
          Status
        >,
        { [r + 1]: 'aktif', [l]: 'banding' },
        `P[${r + 1}] - P[${l}] = ${P[r + 1]} - ${P[l]}`,
      ),
      message: `Dengan prefix sum: P[${r + 1}] mencakup semua sampai indeks ${r}, P[${l}] mencakup semua sebelum indeks ${l}. Selisihnya tepat elemen ${l}..${r}.`,
      line: 5,
      vars: { l, r },
      question: {
        text: `Berapa sum(${l}..${r}) = P[${r + 1}] - P[${l}]?`,
        options: [String(P[r + 1]! - P[l]!), String(P[r + 1]), String(P[r]! - P[l]!)],
        answer: 0,
        why: `${P[r + 1]} - ${P[l]} = ${P[r + 1]! - P[l]!}. Bagian P[${l}] dibuang karena itu jumlah elemen di kiri jendela.`,
      },
    });
    f.push({
      state: mk(
        Object.fromEntries(Array.from({ length: naive }, (_, t) => [l + t, 'selesai'])) as Record<
          number,
          Status
        >,
        { [r + 1]: 'selesai', [l]: 'selesai' },
        '',
      ),
      message: `Hasil = ${P[r + 1]! - P[l]!}, dua pembacaan array saja, berapa pun panjang query. Total untuk q query: O(n + q), bukan O(n·q).`,
      line: 5,
      vars: { hasil: P[r + 1]! - P[l]! },
    });
  }
  return f;
}

export type Prefix2dData = { a: GridData; p: GridData };
export function prefix2dFrames(
  m: number[][],
  q: [number, number, number, number],
): Frame<Prefix2dData>[] {
  const R = m.length;
  const C = m[0]?.length ?? 0;
  const P: (number | undefined)[][] = Array.from({ length: R + 1 }, (_, i) =>
    Array.from({ length: C + 1 }, (_, j) => (i === 0 || j === 0 ? 0 : undefined)),
  );
  const f: Frame<Prefix2dData>[] = [];
  const g = (vals: (number | undefined)[][], st: Record<string, Status> = {}): GridData => ({
    cells: vals.map((row, r) =>
      row.map((v, c) => ({
        ...(v !== undefined ? { v } : {}),
        ...(st[`${r},${c}`] ? { status: st[`${r},${c}`] } : {}),
      })),
    ),
  });
  const mk = (as: Record<string, Status>, ps: Record<string, Status>): Prefix2dData => ({
    a: g(m, as),
    p: g(P, ps),
  });
  f.push({
    state: mk({}, {}),
    message:
      'P[i][j] = jumlah semua sel di persegi panjang dari pojok kiri atas sampai sel (i-1, j-1). Baris dan kolom 0 berisi nol agar tidak ada kasus tepi.',
    line: 1,
    vars: { baris: R, kolom: C },
  });
  for (let i = 0; i < R; i++) {
    for (let j = 0; j < C; j++) {
      const up = P[i]![j + 1]!;
      const left = P[i + 1]![j]!;
      const diag = P[i]![j]!;
      P[i + 1]![j + 1] = m[i]![j]! + up + left - diag;
      f.push({
        state: mk(
          { [`${i},${j}`]: 'banding' },
          {
            [`${i},${j + 1}`]: 'kandidat',
            [`${i + 1},${j}`]: 'kandidat',
            [`${i},${j}`]: 'buang',
            [`${i + 1},${j + 1}`]: 'aktif',
          },
        ),
        message: `P[${i + 1}][${j + 1}] = a(${m[i]![j]}) + atas(${up}) + kiri(${left}) - sudut(${diag}) = ${P[i + 1]![j + 1]}. Atas dan kiri sama-sama menghitung area di sudut, jadi sekali dikurangi.`,
        line: 1,
        vars: { i, j },
      });
    }
  }
  const [r1, c1, r2, c2] = q;
  if (R > 0 && C > 0 && r1 >= 0 && c1 >= 0 && r2 < R && c2 < C && r1 <= r2 && c1 <= c2) {
    const A = P[r2 + 1]![c2 + 1]!,
      B = P[r1]![c2 + 1]!,
      Cc = P[r2 + 1]![c1]!,
      D = P[r1]![c1]!;
    const rect: Record<string, Status> = {};
    for (let i = r1; i <= r2; i++) for (let j = c1; j <= c2; j++) rect[`${i},${j}`] = 'kandidat';
    f.push({
      state: mk(rect, { [`${r2 + 1},${c2 + 1}`]: 'aktif' }),
      message: `Query persegi panjang (${r1},${c1})-(${r2},${c2}). Mulai dari P[${r2 + 1}][${c2 + 1}] = ${A}: semua sel dari pojok kiri atas sampai pojok kanan bawah query.`,
      line: 3,
      vars: { A },
    });
    f.push({
      state: mk(rect, { [`${r2 + 1},${c2 + 1}`]: 'aktif', [`${r1},${c2 + 1}`]: 'banding' }),
      message: `Kurangi bagian atas: P[${r1}][${c2 + 1}] = ${B}. Sekarang ${A} - ${B} = ${A - B}.`,
      line: 3,
      vars: { A, B },
    });
    f.push({
      state: mk(rect, {
        [`${r2 + 1},${c2 + 1}`]: 'aktif',
        [`${r1},${c2 + 1}`]: 'banding',
        [`${r2 + 1},${c1}`]: 'banding',
      }),
      message: `Kurangi bagian kiri: P[${r2 + 1}][${c1}] = ${Cc}. Sekarang ${A - B} - ${Cc} = ${A - B - Cc}. Tapi pojok kiri atas ikut terbuang dua kali.`,
      line: 3,
      vars: { A, B, C: Cc },
    });
    f.push({
      state: mk(rect, {
        [`${r2 + 1},${c2 + 1}`]: 'selesai',
        [`${r1},${c2 + 1}`]: 'selesai',
        [`${r2 + 1},${c1}`]: 'selesai',
        [`${r1},${c1}`]: 'selesai',
      }),
      message: `Tambahkan kembali P[${r1}][${c1}] = ${D}. Hasil = ${A} - ${B} - ${Cc} + ${D} = ${A - B - Cc + D}. Empat pembacaan, O(1) berapa pun ukuran persegi panjang.`,
      line: 3,
      vars: { hasil: A - B - Cc + D },
    });
  }
  return f;
}

export type SubkData = ArrayData & { counts: [number, number][]; need: number | null };
export function subkFrames(nums: number[], k: number): Frame<SubkData>[] {
  const f: Frame<SubkData>[] = [];
  const counts = new Map<number, number>([[0, 1]]);
  let run = 0;
  let ans = 0;
  const cells = (cur = -1, mark: Status = 'aktif'): Cell[] =>
    nums.map((v, i) => ({
      v,
      ...(i === cur ? { status: mark } : i < cur ? { status: 'kandidat' as const } : {}),
    }));
  f.push({
    state: { cells: cells(), pointers: {}, counts: [...counts], need: null },
    message: `Cari banyak subarray berjumlah ${k}. Subarray (j..i] berjumlah k tepat bila prefix[i] - prefix[j] = k, jadi cukup tanya: berapa prefix sebelumnya yang sama dengan prefix[i] - k?`,
    line: 1,
    vars: { k, ans },
  });
  for (let i = 0; i < nums.length; i++) {
    run += nums[i]!;
    const need = run - k;
    const add = counts.get(need) ?? 0;
    ans += add;
    f.push({
      state: { cells: cells(i), pointers: { i }, moved: ['i'], counts: [...counts], need },
      message: `prefix = ${run}. Butuh prefix sebelumnya = ${run} - ${k} = ${need}; di map ada ${add} kali. ${add ? `Jadi ada ${add} subarray berakhir di indeks ${i}.` : 'Tidak ada subarray yang berakhir di sini.'}`,
      line: 4,
      vars: { i, prefix: run, need, ditemukan: add, ans },
      question: {
        text: `prefix = ${run}, k = ${k}. Berapa kali ${need} ada di map?`,
        options: ['0 kali', '1 kali', '2 kali atau lebih'],
        answer: Math.min(add, 2),
        why: `Map menyimpan jumlah kemunculan tiap prefix sebelumnya: ${[...counts].map(([a, b]) => `${a}×${b}`).join(', ')}.`,
      },
    });
    counts.set(run, (counts.get(run) ?? 0) + 1);
    f.push({
      state: { cells: cells(i, 'kandidat'), pointers: { i }, counts: [...counts], need: null },
      message: `Catat prefix ${run} di map untuk elemen-elemen selanjutnya. (Dicatat SETELAH dicari, agar subarray kosong tidak terhitung.)`,
      line: 5,
      vars: { i, prefix: run, ans },
    });
  }
  f.push({
    state: {
      cells: nums.map((v) => ({ v, status: 'selesai' as const })),
      pointers: {},
      counts: [...counts],
      need: null,
    },
    message: `Selesai: ${ans} subarray berjumlah ${k}, dalam satu lintasan O(n). Ini bekerja juga untuk angka negatif, yang membuat sliding window gagal.`,
    vars: { ans },
  });
  return f;
}
