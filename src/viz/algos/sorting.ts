/**
 * Viz f2-01: insertion, merge, dan quick sort sebagai batang yang bergerak.
 * Fokus first principles: hitung perbandingan nyata dan lihat kenapa O(n log n) lebih sedikit dari O(n²).
 */
import type { BarsData, Frame, Status } from '../types';

export type SortMode = 'insertion' | 'merge' | 'quick';
export type SortFrame = Frame<BarsData>;
export const SORT_MAX = 12;

export const SORT_CODE: Record<SortMode, readonly string[]> = {
  insertion: [
    'for i in range(1, n):',
    '    key = a[i]',
    '    j = i - 1',
    '    while j >= 0 and a[j] > key:',
    '        a[j + 1] = a[j]   # geser kanan',
    '        j -= 1',
    '    a[j + 1] = key',
  ],
  merge: [
    'def sort(lo, hi):',
    '    if hi - lo <= 1: return',
    '    mid = (lo + hi) // 2',
    '    sort(lo, mid); sort(mid, hi)',
    '    # gabung dua bagian terurut:',
    '    while i < mid and j < hi:',
    '        ambil yang lebih kecil ke buffer',
    '    sisa salah satu sisi -> buffer',
    '    salin buffer ke a[lo:hi]',
  ],
  quick: [
    'def sort(lo, hi):',
    '    if lo >= hi: return',
    '    pivot = a[hi]; i = lo',
    '    for j in range(lo, hi):',
    '        if a[j] <= pivot:',
    '            swap(a[i], a[j]); i += 1',
    '    swap(a[i], a[hi])   # pivot ke tempatnya',
    '    sort(lo, i - 1); sort(i + 1, hi)',
  ],
};

type Snap = {
  a: number[];
  st?: Record<number, Status>;
  ptr?: Record<string, number>;
  range?: [number, number] | null;
  aux?: (number | null)[];
  auxLabel?: string;
};

const mk = ({ a, st = {}, ptr = {}, range = null, aux, auxLabel }: Snap): BarsData => ({
  bars: a.map((v, i) => (st[i] ? { v, status: st[i] } : { v })),
  pointers: ptr,
  range,
  ...(aux ? { aux, auxLabel } : {}),
});

const done = (n: number): Record<number, Status> =>
  Object.fromEntries(Array.from({ length: n }, (_, i) => [i, 'selesai' as Status]));

function insertion(input: number[]): SortFrame[] {
  const a = [...input];
  const n = a.length;
  const f: SortFrame[] = [];
  let cmp = 0;
  let moves = 0;
  const vars = (extra: Record<string, unknown> = {}) => ({
    perbandingan: cmp,
    geseran: moves,
    ...extra,
  });
  f.push({
    state: mk({ a, st: n ? { 0: 'kandidat' } : {} }),
    message:
      'Elemen pertama sendirian pasti sudah terurut. Sisanya kita sisipkan satu per satu ke bagian kiri yang terurut.',
    line: 1,
    vars: vars(),
  });
  for (let i = 1; i < n; i++) {
    const key = a[i]!;
    const sorted = Object.fromEntries(
      Array.from({ length: i }, (_, k) => [k, 'kandidat' as Status]),
    );
    f.push({
      state: mk({ a, st: { ...sorted, [i]: 'aktif' }, ptr: { key: i }, range: [0, i] }),
      message: `Ambil ${key}. Bagian kiri (indeks 0 sampai ${i - 1}) sudah terurut; cari tempat ${key} di sana.`,
      line: 2,
      vars: vars({ key, i }),
    });
    let j = i;
    while (j > 0) {
      cmp++;
      const need = a[j - 1]! > a[j]!;
      f.push({
        state: mk({
          a,
          st: { ...sorted, [j]: 'banding', [j - 1]: 'banding' },
          ptr: { key: j },
          range: [0, i],
        }),
        message: need
          ? `${a[j - 1]} > ${a[j]}, jadi ${a[j]} harus ke kiri: tukar.`
          : `${a[j - 1]} <= ${a[j]}. Tempatnya sudah benar, berhenti. Elemen di kiri sudah terurut, tidak perlu dicek lagi.`,
        line: 4,
        vars: vars({ key, j }),
        question: {
          text: `Apakah ${a[j]} masih perlu bergeser ke kiri melewati ${a[j - 1]}?`,
          options: ['Ya, tukar', 'Tidak, berhenti'],
          answer: need ? 0 : 1,
          why: need
            ? `${a[j - 1]} lebih besar dari ${a[j]}, jadi urutannya masih terbalik.`
            : `${a[j - 1]} tidak lebih besar, dan semua di kirinya lebih kecil lagi karena bagian kiri sudah terurut.`,
        },
      });
      if (!need) break;
      [a[j - 1], a[j]] = [a[j]!, a[j - 1]!];
      moves++;
      j--;
      f.push({
        state: mk({ a, st: { ...sorted, [j]: 'aktif' }, ptr: { key: j }, range: [0, i] }),
        message: `Tukar. ${key} sekarang di indeks ${j}.`,
        line: 5,
        vars: vars({ key, j }),
      });
    }
  }
  f.push({
    state: mk({ a, st: done(n) }),
    message: `Selesai: ${cmp} perbandingan dan ${moves} geseran untuk n = ${n}. Pada input terbalik, angka ini tumbuh seperti n²/2.`,
    line: 7,
    vars: vars(),
  });
  return f;
}

function merge(input: number[]): SortFrame[] {
  const a = [...input];
  const n = a.length;
  const f: SortFrame[] = [];
  const sortedMask = new Array<boolean>(n).fill(false);
  let cmp = 0;
  const base = (): Record<number, Status> => {
    const st: Record<number, Status> = {};
    sortedMask.forEach((s, i) => {
      if (s) st[i] = 'kandidat';
    });
    return st;
  };
  const vars = (extra: Record<string, unknown> = {}) => ({ perbandingan: cmp, ...extra });
  f.push({
    state: mk({ a }),
    message:
      'Gagasan: dua bagian yang sudah terurut bisa digabung dalam satu lintasan linear. Jadi bagi terus sampai ukuran 1, lalu gabung naik.',
    line: 1,
    vars: vars(),
  });
  const rec = (lo: number, hi: number) => {
    if (hi - lo <= 1) return;
    const mid = (lo + hi) >> 1;
    f.push({
      state: mk({ a, st: base(), range: [lo, hi - 1], ptr: { mid } }),
      message: `Bagi [${lo}..${hi - 1}] menjadi [${lo}..${mid - 1}] dan [${mid}..${hi - 1}]. Selesaikan keduanya dulu (rekursi).`,
      line: 3,
      vars: vars({ lo, mid, hi }),
    });
    rec(lo, mid);
    rec(mid, hi);
    let i = lo;
    let j = mid;
    const out: (number | null)[] = new Array<number | null>(hi - lo).fill(null);
    let k = 0;
    while (i < mid && j < hi) {
      cmp++;
      const takeLeft = a[i]! <= a[j]!;
      f.push({
        state: mk({
          a,
          st: { ...base(), [i]: 'banding', [j]: 'banding' },
          ptr: { i, j },
          range: [lo, hi - 1],
          aux: [...out],
          auxLabel: 'buffer',
        }),
        message: `Bandingkan kepala kiri ${a[i]} dan kepala kanan ${a[j]}: ${takeLeft ? `${a[i]} lebih kecil atau sama` : `${a[j]} lebih kecil`}, ambil ke buffer.`,
        line: 6,
        vars: vars({ i, j }),
        question: {
          text: `Mana yang masuk buffer berikutnya, ${a[i]} (kiri) atau ${a[j]} (kanan)?`,
          options: [`${a[i]} (kiri)`, `${a[j]} (kanan)`],
          answer: takeLeft ? 0 : 1,
          why: 'Kedua bagian sudah terurut, jadi kandidat terkecil yang tersisa pasti salah satu dari dua kepala. Cukup bandingkan keduanya.',
        },
      });
      out[k++] = takeLeft ? a[i++]! : a[j++]!;
    }
    while (i < mid) out[k++] = a[i++]!;
    while (j < hi) out[k++] = a[j++]!;
    f.push({
      state: mk({ a, st: base(), range: [lo, hi - 1], aux: [...out], auxLabel: 'buffer' }),
      message: `Salah satu sisi habis; sisa sisi lainnya sudah terurut, langsung ditempel. Buffer berisi hasil gabungan.`,
      line: 8,
      vars: vars({ lo, hi }),
    });
    for (let t = 0; t < out.length; t++) a[lo + t] = out[t]!;
    for (let t = lo; t < hi; t++) sortedMask[t] = true;
    f.push({
      state: mk({
        a,
        st: Object.fromEntries(
          Array.from({ length: hi - lo }, (_, t) => [lo + t, 'aktif' as Status]),
        ),
        range: [lo, hi - 1],
      }),
      message: `Salin buffer kembali ke [${lo}..${hi - 1}]. Bagian ini sekarang terurut.`,
      line: 9,
      vars: vars({ lo, hi }),
    });
  };
  rec(0, n);
  f.push({
    state: mk({ a, st: done(n) }),
    message: `Selesai: ${cmp} perbandingan untuk n = ${n}. Ada ${Math.ceil(Math.log2(Math.max(n, 1)))} level penggabungan, tiap level paling banyak n perbandingan.`,
    line: 9,
    vars: vars(),
  });
  return f;
}

function quick(input: number[]): SortFrame[] {
  const a = [...input];
  const n = a.length;
  const f: SortFrame[] = [];
  const fixed = new Set<number>();
  let cmp = 0;
  const base = (): Record<number, Status> => {
    const st: Record<number, Status> = {};
    fixed.forEach((i) => (st[i] = 'selesai'));
    return st;
  };
  const vars = (extra: Record<string, unknown> = {}) => ({ perbandingan: cmp, ...extra });
  f.push({
    state: mk({ a }),
    message:
      'Gagasan: pilih satu pivot, kelompokkan "lebih kecil" ke kiri dan "lebih besar" ke kanan. Pivot langsung berada di tempat akhirnya.',
    line: 1,
    vars: vars(),
  });
  const rec = (lo: number, hi: number) => {
    if (lo > hi) return;
    if (lo === hi) {
      fixed.add(lo);
      f.push({
        state: mk({ a, st: base() }),
        message: `Ukuran 1 di indeks ${lo}: otomatis di tempatnya.`,
        line: 2,
        vars: vars({ lo, hi }),
      });
      return;
    }
    const pivot = a[hi]!;
    let i = lo;
    f.push({
      state: mk({ a, st: { ...base(), [hi]: 'aktif' }, ptr: { p: hi, i }, range: [lo, hi] }),
      message: `Pivot = ${pivot} (elemen terakhir, supaya mudah diikuti; di soal nyata pakai pivot acak). Pagar i menandai batas "<= pivot".`,
      line: 3,
      vars: vars({ lo, hi, pivot }),
    });
    for (let j = lo; j < hi; j++) {
      cmp++;
      const small = a[j]! <= pivot;
      f.push({
        state: mk({
          a,
          st: { ...base(), [hi]: 'aktif', [j]: 'banding' },
          ptr: { p: hi, i, j },
          range: [lo, hi],
        }),
        message: small
          ? `${a[j]} <= ${pivot}: masuk kelompok kiri, tukar dengan posisi i lalu i maju.`
          : `${a[j]} > ${pivot}: biarkan di kanan pagar.`,
        line: 5,
        vars: vars({ i, j, pivot }),
        question: {
          text: `Apakah ${a[j]} masuk kelompok kiri (<= pivot ${pivot})?`,
          options: ['Ya', 'Tidak'],
          answer: small ? 0 : 1,
          why: small
            ? `${a[j]} tidak lebih besar dari ${pivot}.`
            : `${a[j]} lebih besar dari ${pivot}, tempatnya di kanan.`,
        },
      });
      if (small) {
        [a[i], a[j]] = [a[j]!, a[i]!];
        i++;
      }
    }
    [a[i], a[hi]] = [a[hi]!, a[i]!];
    fixed.add(i);
    f.push({
      state: mk({ a, st: base(), ptr: { p: i }, range: [lo, hi] }),
      message: `Tukar pivot ke indeks ${i}. Semua di kirinya <= ${pivot}, semua di kanannya > ${pivot}: ${pivot} sudah final.`,
      line: 7,
      vars: vars({ i, pivot }),
    });
    rec(lo, i - 1);
    rec(i + 1, hi);
  };
  rec(0, n - 1);
  f.push({
    state: mk({ a, st: done(n) }),
    message: `Selesai: ${cmp} perbandingan untuk n = ${n}. Kalau pivot selalu terkecil/terbesar (input sudah terurut), partisinya timpang dan biayanya jadi n²/2. Itu sebabnya pivot dipilih acak.`,
    line: 8,
    vars: vars(),
  });
  return f;
}

export function sortFrames(input: number[], mode: SortMode): SortFrame[] {
  if (mode === 'insertion') return insertion(input);
  if (mode === 'merge') return merge(input);
  return quick(input);
}
