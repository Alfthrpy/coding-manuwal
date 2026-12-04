/** Viz f0-06: algoritma Euclid. gcd(a, b) = gcd(b, a mod b) karena setiap pembagi persekutuan a dan b juga membagi a mod b. */
import type { Frame, TableData } from '../types';

export type EuclidFrame = Frame<TableData>;

export const EUCLID_CODE = [
  'def gcd(a, b):',
  '    while b:',
  '        a, b = b, a % b',
  '    return a',
] as const;

export function gcd(a: number, b: number): number {
  while (b) [a, b] = [b, a % b];
  return a;
}

export function euclidFrames(a0: number, b0: number): EuclidFrame[] {
  const f: EuclidFrame[] = [];
  let a = a0;
  let b = b0;
  const rows: { a: number; b: number; r?: number }[] = [];
  const table = (hot?: 'r' | 'done'): TableData => ({
    rowHeaders: rows.map((_, i) => `#${i + 1}`),
    colHeaders: ['a', 'b', 'a mod b'],
    cells: rows.map((row, i) => {
      const isLast = i === rows.length - 1;
      return [
        { v: row.a },
        { v: row.b, ...(hot === 'done' && isLast ? { status: 'selesai' as const } : {}) },
        row.r === undefined
          ? {}
          : {
              v: row.r,
              status: isLast
                ? hot === 'r'
                  ? ('aktif' as const)
                  : hot === 'done'
                    ? undefined
                    : undefined
                : undefined,
            },
      ];
    }),
    rule: 'gcd(a, b) = gcd(b, a mod b). Berhenti saat b = 0; jawabannya a.',
    activeRow: rows.length - 1,
  });
  f.push({
    state: {
      rowHeaders: [],
      colHeaders: ['a', 'b', 'a mod b'],
      cells: [],
      rule: 'gcd(a, b) = gcd(b, a mod b). Berhenti saat b = 0; jawabannya a.',
    },
    message: `Cari gcd(${a0}, ${b0}). Kuncinya: pembagi apa pun yang membagi a dan b juga membagi a mod b (karena a mod b = a - k·b), dan sebaliknya. Jadi soalnya bisa diperkecil tanpa mengubah jawaban.`,
    line: 1,
    vars: { a, b },
  });
  while (b !== 0) {
    rows.push({ a, b });
    const r = a % b;
    const q = Math.floor(a / b);
    f.push({
      state: table(),
      message: `a = ${a}, b = ${b}. Hitung sisa pembagian.`,
      line: 2,
      vars: { a, b },
      question: {
        text: `Berapa ${a} mod ${b}?`,
        options: [...new Set([r, q, r + 1, r + 2])].slice(0, 3).map(String),
        answer: 0,
        why: `${a} = ${q} × ${b} + ${r}, jadi sisanya ${r}.`,
      },
    });
    rows[rows.length - 1]!.r = r;
    f.push({
      state: table('r'),
      message: `${a} = ${q} × ${b} + ${r}. Sisa ${r} lebih kecil dari ${b}, jadi angka cepat mengecil (paling sedikit setengahnya setiap dua langkah).`,
      line: 3,
      vars: { a, b, 'a mod b': r },
    });
    [a, b] = [b, r];
  }
  f.push({
    state: table('done'),
    message: `b = 0, jadi gcd = ${a}. ${a0 > 0 && b0 > 0 ? `lcm = ${a0} × ${b0} / ${a} = ${(a0 / a) * b0} (bagi dulu baru kali, supaya tidak meluap).` : ''}`,
    line: 4,
    vars: { gcd: a },
  });
  return f;
}
