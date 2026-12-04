/**
 * Viz f0-03: Array.prototype.sort() bawaan membandingkan sebagai STRING. Insertion sort dengan dua pembanding,
 * ditampilkan sebagai batang supaya terlihat jelas kapan urutan "salah" menurut besar angka.
 */
import type { BarsData, Frame, Status } from '../types';

export type LexMode = 'default' | 'numeric';
export type LexFrame = Frame<BarsData>;
export const LEX_MAX = 10;

export const LEX_CODE: Record<LexMode, readonly string[]> = {
  default: ['arr.sort()', '// sama dengan:', 'arr.sort((a, b) => String(a) < String(b) ? -1 : 1)'],
  numeric: ['arr.sort((a, b) => a - b)', '// negatif: a duluan', '// positif: b duluan'],
};

/** true bila x harus berada SEBELUM y. */
export function before(x: number, y: number, mode: LexMode): boolean {
  return mode === 'default' ? String(x) < String(y) : x < y;
}

export function lexFrames(input: number[], mode: LexMode): LexFrame[] {
  const a = [...input];
  const f: LexFrame[] = [];
  const bars = (st: Record<number, Status> = {}): BarsData => ({
    bars: a.map((v, i) => (st[i] ? { v, status: st[i] } : { v })),
    pointers: {},
  });
  const rule = mode === 'default' ? 'sebagai teks' : 'sebagai angka';
  f.push({
    state: bars(),
    message: `Urutkan ${rule}. ${mode === 'default' ? 'Tinggi batang adalah nilai angka sebenarnya; perhatikan apakah urutannya akhirnya naik.' : 'Pembanding a - b memakai nilai angka, jadi urutan mengikuti tinggi batang.'}`,
    line: 1,
    vars: { pembanding: mode === 'default' ? 'String(a) < String(b)' : 'a - b' },
  });
  for (let i = 1; i < a.length; i++) {
    let j = i;
    while (j > 0) {
      const x = a[j - 1]!;
      const y = a[j]!;
      const swap = before(y, x, mode);
      const why =
        mode === 'default'
          ? `Bandingkan "${x}" dan "${y}" huruf demi huruf: ${firstDiff(String(x), String(y))}.`
          : `${y} ${y < x ? '<' : '>='} ${x} sebagai angka.`;
      f.push({
        state: bars({ [j - 1]: 'banding', [j]: 'banding' }),
        message: `${why} ${swap ? `Jadi ${y} harus di depan ${x}: tukar.` : 'Urutan sudah sesuai, berhenti.'}`,
        line: mode === 'default' ? 1 : 1,
        vars: {
          x: `"${x}"`.replace(/"/g, mode === 'default' ? '"' : ''),
          y: `"${y}"`.replace(/"/g, mode === 'default' ? '"' : ''),
        },
        question:
          mode === 'default'
            ? {
                text: `Menurut sort() bawaan, mana yang lebih dulu: "${x}" atau "${y}"?`,
                options: [`${x}`, `${y}`],
                answer: swap ? 1 : 0,
                why: why,
              }
            : undefined,
      });
      if (!swap) break;
      [a[j - 1], a[j]] = [y, x];
      j--;
    }
  }
  const ok = a.every((v, i) => i === 0 || a[i - 1]! <= v);
  f.push({
    state: bars(
      Object.fromEntries(a.map((_, i) => [i, ok ? 'selesai' : 'buang'])) as Record<number, Status>,
    ),
    message: ok
      ? 'Hasil naik menurut nilai angka. Ini yang biasanya kita maksud.'
      : 'Hasil BUKAN urut menurut nilai angka: batang tidak naik. Ini jebakan klasik sort() tanpa pembanding di JavaScript dan TypeScript.',
    vars: { 'urut menurut angka': ok },
  });
  return f;
}

function firstDiff(x: string, y: string): string {
  const n = Math.min(x.length, y.length);
  for (let i = 0; i < n; i++) {
    if (x[i] !== y[i])
      return `karakter ke-${i + 1} berbeda, '${x[i]}' ${x[i]! < y[i]! ? '<' : '>'} '${y[i]}'`;
  }
  return x.length < y.length
    ? `"${x}" adalah awalan dari "${y}", yang pendek lebih dulu`
    : `"${y}" adalah awalan dari "${x}", yang pendek lebih dulu`;
}
