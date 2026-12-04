/**
 * Viz f1-08: sliding window maximum dengan deque monotonik (menyimpan indeks, nilainya menurun dari depan ke belakang).
 * Elemen yang lebih kecil dari pendatang baru tidak mungkin jadi maksimum lagi, jadi dibuang dari belakang.
 */
import type { ArrayData, Frame, Status } from '../types';

export type DequeScene = { seq: ArrayData; dq: ArrayData; out: number[] };
export type DequeFrame = Frame<DequeScene>;
export const DEQUE_MAX = 14;

export const DEQUE_CODE = [
  'dq = deque()   # indeks, nilainya menurun',
  'for i, x in enumerate(a):',
  '    while dq and a[dq[-1]] <= x: dq.pop()      # buang yang kalah',
  '    dq.append(i)',
  '    if dq[0] <= i - k: dq.popleft()             # keluar jendela',
  '    if i >= k - 1: out.append(a[dq[0]])         # depan = maksimum',
] as const;

export function slidingMaxFrames(a: number[], k: number): DequeFrame[] {
  const f: DequeFrame[] = [];
  const dq: number[] = [];
  const out: number[] = [];
  const scene = (cur: number, st: Record<number, Status> = {}): DequeScene => {
    const lo = Math.max(0, cur - k + 1);
    return {
      seq: {
        cells: a.map((v, i) => ({
          v,
          ...(st[i]
            ? { status: st[i] }
            : cur >= 0 && i >= lo && i <= cur
              ? { status: 'kandidat' as const }
              : {}),
        })),
        pointers: cur >= 0 ? { i: cur } : {},
        range: cur >= 0 ? [lo, cur] : null,
      },
      dq: {
        cells: dq.map((idx) => ({
          v: `${a[idx]}`,
          ...(st[-1 - idx] ? { status: st[-1 - idx] } : {}),
        })),
        pointers: dq.length ? { depan: 0, belakang: dq.length - 1 } : {},
      },
      out: [...out],
    };
  };
  f.push({
    state: scene(-1),
    message: `Cari maksimum tiap jendela berukuran ${k}. Memindai tiap jendela itu O(n·k). Deque menjaga kandidat maksimum dalam urutan menurun sehingga maksimum selalu di depan.`,
    line: 1,
    vars: { k },
  });
  for (let i = 0; i < a.length; i++) {
    const x = a[i]!;
    while (dq.length && a[dq[dq.length - 1]!]! <= x) {
      const idx = dq[dq.length - 1]!;
      f.push({
        state: scene(i, { [i]: 'banding', [-1 - idx]: 'banding' }),
        message: `${a[idx]} (di indeks ${idx}) <= ${x} yang datang lebih akhir. ${a[idx]} tidak akan pernah jadi maksimum lagi: ${x} lebih besar DAN keluar jendela lebih lambat. Buang dari belakang.`,
        line: 3,
        vars: { i, x, 'ukuran deque': dq.length },
        question: {
          text: `${x} datang. Ujung belakang deque: ${a[idx]}. Dibuang?`,
          options: ['Ya, dibuang', 'Tidak, dipertahankan'],
          answer: 0,
          why: `${a[idx]} <= ${x} dan ${x} bertahan di jendela lebih lama, jadi ${a[idx]} tidak mungkin jadi maksimum.`,
        },
      });
      dq.pop();
    }
    if (dq.length) {
      const idx = dq[dq.length - 1]!;
      f.push({
        state: scene(i, { [i]: 'banding', [-1 - idx]: 'banding' }),
        message: `${a[idx]} > ${x}: ${x} masih bisa jadi maksimum setelah ${a[idx]} keluar jendela, jadi tidak ada yang dibuang.`,
        line: 3,
        vars: { i, x },
        question: {
          text: `${x} datang. Ujung belakang deque: ${a[idx]}. Dibuang?`,
          options: ['Ya, dibuang', 'Tidak, dipertahankan'],
          answer: 1,
          why: `${a[idx]} lebih besar dari ${x}, jadi masih mungkin jadi maksimum.`,
        },
      });
    }
    dq.push(i);
    f.push({
      state: scene(i, { [i]: 'aktif' }),
      message: `Masukkan indeks ${i} (nilai ${x}) di belakang. Deque kini menurun dari depan ke belakang.`,
      line: 4,
      vars: { i, x, 'ukuran deque': dq.length },
    });
    if (dq[0]! <= i - k) {
      const old = dq[0]!;
      f.push({
        state: scene(i, { [-1 - old]: 'buang' }),
        message: `Indeks depan ${old} sudah di luar jendela [${i - k + 1}..${i}]. Buang dari depan.`,
        line: 5,
        vars: { i, depan: old },
      });
      dq.shift();
    }
    if (i >= k - 1) {
      out.push(a[dq[0]!]!);
      f.push({
        state: scene(i, { [dq[0]!]: 'selesai' }),
        message: `Jendela [${i - k + 1}..${i}] lengkap. Maksimumnya elemen paling depan deque: ${a[dq[0]!]}.`,
        line: 6,
        vars: { i, maksimum: a[dq[0]!], hasil: `[${out.join(', ')}]` },
      });
    }
  }
  f.push({
    state: scene(-1, {}),
    message: `Selesai: ${out.length} jendela. Tiap indeks masuk deque sekali dan keluar paling banyak sekali, jadi total O(n) walaupun ada while di dalam for.`,
    vars: { hasil: `[${out.join(', ')}]` },
  });
  return f;
}
