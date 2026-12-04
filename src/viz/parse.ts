/** Parser input viz: "angka ; angka" (bagian dipisah titik koma). Pesan galat spesifik, bahasa Indonesia. */
import type { Parsed } from './helpers';
import { parseNumberList } from './helpers';

export function splitParts(text: string, count: number, hint: string): Parsed<string[]> {
  const parts = text.split(';').map((s) => s.trim());
  if (parts.length !== count || parts.some((p) => p === ''))
    return { ok: false, error: `Isi ${count} bagian dipisah titik koma, mis. ${hint}.` };
  return { ok: true, value: parts };
}

/** "1 2 3 ; 4" -> { list: [1,2,3], rest: [4] }. */
export function parseListAndInts(
  text: string,
  restCount: number,
  hint: string,
  opts: { max?: number; min?: number; minValue?: number; maxValue?: number } = {},
): Parsed<{ list: number[]; rest: number[] }> {
  const p = splitParts(text, 2, hint);
  if (!p.ok) return p;
  const list = parseNumberList(p.value[0]!, { max: opts.max ?? 10, min: opts.min ?? 1 });
  if (!list.ok) return list;
  const rest = parseNumberList(p.value[1]!, { max: restCount, min: restCount });
  if (!rest.ok)
    return {
      ok: false,
      error:
        restCount === 1
          ? 'Setelah titik koma isi satu bilangan bulat.'
          : `Setelah titik koma isi ${restCount} bilangan bulat.`,
    };
  if (opts.minValue !== undefined || opts.maxValue !== undefined) {
    for (const v of rest.value) {
      if (opts.minValue !== undefined && v < opts.minValue)
        return { ok: false, error: `Nilai ${v} terlalu kecil (minimal ${opts.minValue}).` };
      if (opts.maxValue !== undefined && v > opts.maxValue)
        return { ok: false, error: `Nilai ${v} terlalu besar (maksimal ${opts.maxValue}).` };
    }
  }
  return { ok: true, value: { list: list.value, rest: rest.value } };
}
