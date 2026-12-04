/**
 * Viz f2-02: pembanding kustom. 'largest' = Largest Number: a lebih dulu dari b bila a+b > b+a (string).
 * 'compress' = coordinate compression: nilai besar diganti peringkatnya (urutan tetap, angka kecil).
 */
import type { ArrayData, Cell, Frame, Status } from '../types';

export type ComparatorMode = 'largest' | 'compress';
export type ComparatorScene = { a: ArrayData; b?: ArrayData; note?: string };
export type ComparatorFrame = Frame<ComparatorScene>;
export const COMPARATOR_MAX = 8;

export const COMPARATOR_CODE: Record<ComparatorMode, readonly string[]> = {
  largest: [
    'def cmp(a, b):',
    '    # a harus di depan b bila a+b > b+a',
    '    return -1 if a + b > b + a else 1',
    'tokens.sort(key=cmp_to_key(cmp))',
    '"".join(tokens)',
  ],
  compress: [
    'vals = sorted(set(a))            # nilai unik terurut',
    'rank = {v: i for i, v in enumerate(vals)}',
    'compressed = [rank[x] for x in a]',
  ],
};

const strCells = (xs: string[], st: Record<number, Status> = {}): Cell[] =>
  xs.map((v, i) => ({ v, ...(st[i] ? { status: st[i] } : {}) }));

export function largestFrames(nums: number[]): ComparatorFrame[] {
  const a = nums.map(String);
  const f: ComparatorFrame[] = [];
  const scene = (st: Record<number, Status> = {}, note?: string): ComparatorScene => ({
    a: { cells: strCells(a, st), pointers: {} },
    ...(note ? { note } : {}),
  });
  const naive = [...nums].sort((x, y) => y - x).join('');
  f.push({
    state: scene(),
    message: `Susun angka agar hasil gabungan terbesar. Urut menurun biasa menghasilkan "${naive}", yang belum tentu terbesar (mis. 9 lalu 34 lebih baik dari 34 lalu 9 hanya karena isi digitnya). Kita butuh aturan antar PASANGAN: a di depan b bila a+b > b+a.`,
    line: 1,
    vars: {},
  });
  for (let i = 1; i < a.length; i++) {
    let j = i;
    while (j > 0) {
      const x = a[j - 1]!;
      const y = a[j]!;
      const ab = y + x;
      const ba = x + y;
      const swap = ab > ba;
      f.push({
        state: scene({ [j - 1]: 'banding', [j]: 'banding' }),
        message: `"${y}"+"${x}" = ${ab} lawan "${x}"+"${y}" = ${ba}. ${swap ? `${ab} > ${ba}, jadi ${y} harus di depan ${x}: tukar.` : `${ab} <= ${ba}, urutan sudah benar.`}`,
        line: 3,
        vars: { 'y lalu x': ab, 'x lalu y': ba },
        question: {
          text: `Mana yang lebih baik di depan: "${x}" lalu "${y}" (${ba}) atau "${y}" lalu "${x}" (${ab})?`,
          options: [`${x} dulu (${ba})`, `${y} dulu (${ab})`],
          answer: swap ? 1 : 0,
          why: 'Bandingkan dua hasil gabungan langsung, bukan angkanya satu per satu. Aturan ini konsisten (transitif), sehingga sort bekerja.',
        },
      });
      if (!swap) break;
      [a[j - 1], a[j]] = [y, x];
      j--;
    }
  }
  const res = a.join('');
  const final = /^0+$/.test(res) ? '0' : res;
  f.push({
    state: scene(
      Object.fromEntries(a.map((_, i) => [i, 'selesai'])) as Record<number, Status>,
      final,
    ),
    message: `Hasil gabungan: ${final}. ${final !== naive ? `Berbeda dari urut menurun biasa (${naive}).` : 'Kebetulan sama dengan urut menurun biasa, coba [3, 30, 34, 5, 9].'}${/^0+$/.test(res) && a.length > 1 ? ' Semua nol digabung menjadi "0" saja.' : ''}`,
    line: 5,
    vars: { hasil: final },
  });
  return f;
}

export function compressFrames(nums: number[]): ComparatorFrame[] {
  const f: ComparatorFrame[] = [];
  const uniq = [...new Set(nums)].sort((x, y) => x - y);
  f.push({
    state: { a: { cells: nums.map((v) => ({ v })), pointers: {} }, note: 'nilai asli' },
    message: `Nilai bisa sangat besar (sampai 10⁹), padahal yang penting hanya URUTAN relatifnya. Kita petakan tiap nilai ke peringkatnya di antara nilai unik, supaya bisa dipakai sebagai indeks array.`,
    line: 1,
    vars: { n: nums.length },
  });
  f.push({
    state: {
      a: { cells: nums.map((v) => ({ v })), pointers: {} },
      b: { cells: uniq.map((v) => ({ v, status: 'kandidat' as const })), pointers: {} },
      note: 'nilai unik terurut',
    },
    message: `Ambil nilai unik lalu urutkan: [${uniq.join(', ')}]. Indeks di daftar ini adalah peringkat.`,
    line: 1,
    vars: { unik: uniq.length },
  });
  const out: (number | string)[] = nums.map(() => '·');
  nums.forEach((x, i) => {
    const r = uniq.indexOf(x);
    out[i] = r;
    f.push({
      state: {
        a: {
          cells: nums.map((v, k) => ({
            v,
            ...(k === i
              ? { status: 'aktif' as const }
              : k < i
                ? { status: 'kandidat' as const }
                : {}),
          })),
          pointers: {},
        },
        b: {
          cells: uniq.map((v, k) => ({ v, ...(k === r ? { status: 'aktif' as const } : {}) })),
          pointers: { rank: r },
        },
        note: `hasil: [${out.join(', ')}]`,
      },
      message: `${x} ada di indeks ${r} pada nilai unik terurut, jadi peringkatnya ${r}. (Di kode nyata dicari dengan dict atau binary search, bukan indexOf.)`,
      line: 3,
      vars: { x, peringkat: r },
      question: {
        text: `Berapa peringkat ${x} di antara [${uniq.join(', ')}]?`,
        options: [...new Set([r, r + 1, Math.max(0, r - 1)])].map(String),
        answer: 0,
        why: `${x} adalah nilai unik terurut ke-${r + 1}, jadi indeksnya ${r}.`,
      },
    });
  });
  f.push({
    state: {
      a: { cells: out.map((v) => ({ v, status: 'selesai' as const })), pointers: {} },
      b: { cells: uniq.map((v) => ({ v })), pointers: {} },
      note: `hasil: [${out.join(', ')}]`,
    },
    message: `Selesai: urutan relatif sama persis, tetapi nilai kini 0..${uniq.length - 1}. Cocok untuk array frekuensi atau Fenwick tree berukuran kecil.`,
    line: 3,
    vars: { 'rentang baru': `0..${uniq.length - 1}` },
  });
  return f;
}

export function comparatorFrames(mode: ComparatorMode, nums: number[]): ComparatorFrame[] {
  return mode === 'largest' ? largestFrames(nums) : compressFrames(nums);
}
