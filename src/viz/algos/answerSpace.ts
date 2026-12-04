/**
 * Viz f2-04: binary search pada jawaban (Split Array Largest Sum). Yang dibelah dua adalah RUANG JAWABAN,
 * bukan array. feasible(x) = "bisakah dibagi <= m bagian dengan jumlah tiap bagian <= x?" monoton: F...FT...T.
 */
import type { ArrayData, Frame, Status } from '../types';

export type AnswerScene = {
  space: ArrayData;
  nums: ArrayData;
  groups: number[][];
  limit: number | null;
  m: number;
  feasible: boolean | null;
};
export type AnswerFrame = Frame<AnswerScene>;
export const ANSWER_MAX_SPACE = 36;

export const ANSWER_CODE = [
  'def feasible(cap):          # tiap bagian <= cap?',
  '    parts, cur = 1, 0',
  '    for x in nums:',
  '        if cur + x > cap: parts += 1; cur = 0',
  '        cur += x',
  '    return parts <= m',
  'lo, hi = max(nums), sum(nums)',
  'while lo < hi:',
  '    mid = (lo + hi) // 2',
  '    if feasible(mid): hi = mid',
  '    else: lo = mid + 1',
] as const;

export function groupGreedy(nums: number[], cap: number): number[][] {
  const groups: number[][] = [[]];
  let cur = 0;
  for (const x of nums) {
    if (cur + x > cap) {
      groups.push([]);
      cur = 0;
    }
    groups[groups.length - 1]!.push(x);
    cur += x;
  }
  return groups;
}

export function splitArrayAnswer(nums: number[], m: number): number {
  let lo = Math.max(...nums);
  let hi = nums.reduce((a, b) => a + b, 0);
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (groupGreedy(nums, mid).length <= m) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

export function answerFrames(nums: number[], m: number): AnswerFrame[] {
  const f: AnswerFrame[] = [];
  const L0 = Math.max(...nums);
  const H0 = nums.reduce((a, b) => a + b, 0);
  const space = (
    lo: number,
    hi: number,
    mid = -1,
    known: Map<number, boolean> = new Map(),
  ): ArrayData => ({
    cells: Array.from({ length: H0 - L0 + 1 }, (_, i) => {
      const v = L0 + i;
      const status: Status | undefined =
        v === mid
          ? 'aktif'
          : v < lo || v > hi
            ? 'buang'
            : known.get(v) === true
              ? 'selesai'
              : 'kandidat';
      return { v, ...(status ? { status } : {}) };
    }),
    pointers: { ...(lo <= hi ? { lo: lo - L0, hi: hi - L0 } : {}) },
    range: lo <= hi ? [lo - L0, hi - L0] : null,
  });
  const numsCells = (groups: number[][]): ArrayData => {
    const cells: ArrayData['cells'] = [];
    groups.forEach((g, gi) =>
      g.forEach((v) => cells.push({ v, status: gi % 2 === 0 ? 'kandidat' : 'banding' })),
    );
    return { cells: cells.length ? cells : nums.map((v) => ({ v })), pointers: {} };
  };
  let lo = L0;
  let hi = H0;
  const known = new Map<number, boolean>();
  f.push({
    state: {
      space: space(lo, hi),
      nums: numsCells([]),
      groups: [],
      limit: null,
      m,
      feasible: null,
    },
    message: `Bagi array jadi paling banyak ${m} bagian; kita ingin jumlah bagian TERBESAR sekecil mungkin. Jawabannya pasti di antara max(nums) = ${L0} (satu elemen harus muat) dan sum(nums) = ${H0} (satu bagian saja). Kita belah dua ruang jawaban ini.`,
    line: 7,
    vars: { lo, hi, m },
  });
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    const groups = groupGreedy(nums, mid);
    const ok = groups.length <= m;
    f.push({
      state: {
        space: space(lo, hi, mid, known),
        nums: numsCells(groups),
        groups,
        limit: mid,
        m,
        feasible: ok,
      },
      message: `Uji batas mid = ${mid}: isi tiap bagian serakah sampai nyaris melebihi ${mid}. Jadi ${groups.length} bagian (${groups.map((g) => g.join('+')).join(' | ')}). ${ok ? `${groups.length} <= ${m}: layak.` : `${groups.length} > ${m}: tidak layak.`}`,
      line: 6,
      vars: { lo, hi, mid, bagian: groups.length },
      question: {
        text: `Dengan batas ${mid} per bagian, apakah cukup ${m} bagian atau kurang?`,
        options: [`Cukup (${groups.length} <= ${m})`, `Tidak cukup (${groups.length} > ${m})`],
        answer: ok ? 0 : 1,
        why: `Serakah: masukkan elemen ke bagian saat ini selama jumlahnya tidak melebihi ${mid}; baru buka bagian baru saat terpaksa.`,
      },
    });
    known.set(mid, ok);
    if (ok) hi = mid;
    else lo = mid + 1;
    f.push({
      state: {
        space: space(lo, hi, -1, known),
        nums: numsCells(groups),
        groups,
        limit: mid,
        m,
        feasible: ok,
      },
      message: ok
        ? `Layak, jadi semua batas lebih besar dari ${mid} juga layak dan tidak mungkin lebih kecil dari jawaban. Buang kanan: hi = ${hi}.`
        : `Tidak layak, jadi semua batas <= ${mid} juga tidak layak. Buang kiri: lo = ${lo}.`,
      line: ok ? 10 : 11,
      vars: { lo, hi },
    });
  }
  f.push({
    state: {
      space: {
        ...space(lo, hi, lo, known),
        cells: space(lo, hi, lo, known).cells.map((c) =>
          c.v === lo ? { ...c, status: 'selesai' as const } : c,
        ),
      },
      nums: numsCells(groupGreedy(nums, lo)),
      groups: groupGreedy(nums, lo),
      limit: lo,
      m,
      feasible: true,
    },
    message: `lo = hi = ${lo}: itulah batas terkecil yang masih layak. ${Math.ceil(Math.log2(H0 - L0 + 1))} putaran untuk ruang ${H0 - L0 + 1} kandidat; tiap uji O(n).`,
    line: 7,
    vars: { jawaban: lo },
  });
  return f;
}
