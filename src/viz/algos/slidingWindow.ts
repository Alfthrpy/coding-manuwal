/**
 * Sliding window variabel: substring terpanjang tanpa karakter berulang.
 * Fungsi murni penghasil frame; UI di src/components/viz/SlidingWindowViz.tsx.
 */
import type { ArrayData, Cell, Frame, Status } from '../types';

export type SlidingData = ArrayData & {
  /** isi peta frekuensi window, urutan kemunculan; hanya yang > 0 */
  freq: [string, number][];
};
export type SlidingFrame = Frame<SlidingData>;

export const SLIDING_WINDOW_CODE = [
  'def longest_unique(s):',
  '    count = {}',
  '    left = best = 0',
  '    for right, ch in enumerate(s):',
  '        count[ch] = count.get(ch, 0) + 1',
  '        while count[ch] > 1:',
  '            count[s[left]] -= 1',
  '            left += 1',
  '        best = max(best, right - left + 1)',
  '    return best',
] as const;

/** Jawaban tanpa frame (pembanding di test). */
export function longestUniqueLength(s: string): number {
  const last = new Map<string, number>();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right]!;
    const prev = last.get(ch);
    if (prev !== undefined && prev >= left) left = prev + 1;
    last.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}

/** Sel kiri window = `buang`, di dalam window = `kandidat`, sisanya belum dibaca. */
function cells(s: string, l: number, r: number, special: Record<number, Status> = {}): Cell[] {
  return [...s].map((v, i) => {
    const status = special[i] ?? (i < l ? 'buang' : i <= r ? 'kandidat' : undefined);
    return status ? { v, status } : { v };
  });
}

const snapshot = (count: Map<string, number>): [string, number][] =>
  [...count.entries()].filter(([, c]) => c > 0);

export function slidingWindowFrames(s: string): SlidingFrame[] {
  const n = s.length;
  const frames: SlidingFrame[] = [];
  const count = new Map<string, number>();
  let left = 0;
  let best = 0;
  let bestLeft = 0;

  frames.push({
    state: { cells: cells(s, 0, -1), pointers: {}, range: null, freq: [] },
    message:
      n === 0
        ? 'String kosong, jadi tidak ada window dan jawabannya 0.'
        : 'Window masih kosong. Kita perbesar ke kanan satu karakter, dan menyusut dari kiri bila ada karakter berulang.',
    line: 3,
    vars: { left: 0, best: 0 },
  });

  for (let right = 0; right < n; right++) {
    const ch = s[right]!;
    count.set(ch, (count.get(ch) ?? 0) + 1);
    const dup = count.get(ch)! > 1;
    const firstDup = dup ? s.indexOf(ch, left) : -1;

    frames.push({
      state: {
        cells: cells(s, left, right, {
          [right]: dup ? 'banding' : 'aktif',
          ...(dup ? { [firstDup]: 'banding' } : {}),
        }),
        pointers: { L: left, R: right },
        moved: ['R'],
        range: [left, right],
        freq: snapshot(count),
      },
      message: dup
        ? `R maju ke '${ch}'. Karakter '${ch}' sudah ada di window (indeks ${firstDup}), jadi window tidak valid.`
        : `R maju ke '${ch}'. Karakter ini belum ada di window, jadi window tetap valid.`,
      line: 5,
      vars: { left, right, ch, 'count[ch]': count.get(ch), best },
      question: {
        text: `Setelah menambah '${ch}', apakah window masih valid?`,
        options: ['Masih valid', 'Tidak valid, harus menyusut dari kiri'],
        answer: dup ? 1 : 0,
        why: dup
          ? `'${ch}' sekarang muncul ${count.get(ch)} kali. Window valid hanya bila setiap karakter muncul paling banyak sekali.`
          : `'${ch}' baru muncul sekali di window, tidak ada karakter berulang.`,
      },
    });

    while (count.get(ch)! > 1) {
      const out = s[left]!;
      count.set(out, count.get(out)! - 1);
      left++;
      const still = count.get(ch)! > 1;
      frames.push({
        state: {
          cells: cells(s, left, right, { [left - 1]: 'buang' }),
          pointers: { L: left, R: right },
          moved: ['L'],
          range: left <= right ? [left, right] : null,
          freq: snapshot(count),
        },
        message: still
          ? `Buang '${out}' dari kiri, L maju. '${ch}' masih berulang, lanjut menyusut.`
          : `Buang '${out}' dari kiri, L maju. Sekarang '${ch}' hanya muncul sekali, window valid lagi.`,
        line: 7,
        vars: { left, right, ch, 'count[ch]': count.get(ch), best },
      });
    }

    const len = right - left + 1;
    const improved = len > best;
    if (improved) {
      best = len;
      bestLeft = left;
    }
    frames.push({
      state: {
        cells: cells(s, left, right),
        pointers: { L: left, R: right },
        range: [left, right],
        freq: snapshot(count),
      },
      message: improved
        ? `Window valid dengan panjang ${len}, lebih panjang dari sebelumnya. best menjadi ${best}.`
        : `Window valid dengan panjang ${len}, tidak melebihi best (${best}).`,
      line: 9,
      vars: { left, right, panjang: len, best },
    });
  }

  if (n > 0) {
    const special: Record<number, Status> = {};
    for (let i = bestLeft; i < bestLeft + best; i++) special[i] = 'selesai';
    frames.push({
      state: {
        cells: cells(s, 0, -1, special),
        pointers: {},
        range: [bestLeft, bestLeft + best - 1],
        freq: [],
      },
      message: `Semua karakter sudah dibaca. Window valid terpanjang berukuran ${best}: "${s.slice(bestLeft, bestLeft + best)}".`,
      line: 10,
      vars: { best, hasil: best },
    });
  }
  return frames;
}
