/**
 * Viz f0-04: pembaca token. Seluruh stdin dibaca sekali, dipecah per spasi/baris menjadi daftar token,
 * lalu program mengonsumsi token satu per satu dengan sebuah penunjuk. Newline tidak penting; urutan penting.
 */
import type { ArrayData, Frame } from '../types';

export type TokenProgram = 'array' | 'queries';
export type TokenFrame = Frame<ArrayData>;
export const TOKEN_MAX = 20;

export const TOKEN_CODE: Record<TokenProgram, readonly string[]> = {
  array: [
    'data = sys.stdin.read().split()',
    'pos = 0',
    'n = int(data[pos]); pos += 1',
    'arr = [int(x) for x in data[pos:pos + n]]',
    'pos += n',
  ],
  queries: [
    'data = sys.stdin.read().split()',
    'n, q = int(data[0]), int(data[1]); pos = 2',
    'arr = [int(x) for x in data[pos:pos + n]]; pos += n',
    'for _ in range(q):',
    '    l, r = int(data[pos]), int(data[pos + 1]); pos += 2',
  ],
};

export const TOKEN_DEFAULT: Record<TokenProgram, string> = {
  array: '4\n10 20 30 40',
  queries: '3 2\n5 1 7\n1 2\n2 3',
};

export function tokenFrames(text: string, program: TokenProgram): TokenFrame[] {
  const tokens = text.split(/\s+/).filter(Boolean);
  const f: TokenFrame[] = [];
  let pos = 0;
  const cells = (reading: number[] = []): ArrayData['cells'] =>
    tokens.map((v, i) => ({
      v,
      ...(reading.includes(i)
        ? { status: 'aktif' as const }
        : i < pos
          ? { status: 'selesai' as const }
          : {}),
    }));
  const ptr = (): Record<string, number> => (pos < tokens.length ? { pos } : {});
  const raw = text.replace(/\n/g, '\\n');
  const missing = (need: string): TokenFrame => ({
    state: { cells: cells(), pointers: {} },
    message: `Butuh token untuk ${need}, tetapi token sudah habis (pos = ${pos}, hanya ada ${tokens.length}). Python: IndexError. Biasanya format input yang dibaca tidak cocok dengan soal.`,
    line: 1,
    vars: { pos, 'jumlah token': tokens.length },
  });
  f.push({
    state: { cells: cells(), pointers: ptr() },
    message: `read().split() memecah teks mentah "${raw}" menjadi ${tokens.length} token. Pemisah baris dan spasi sama saja; yang penting urutan token.`,
    line: 1,
    vars: { pos, 'jumlah token': tokens.length },
  });
  const need = (k: number) => pos + k <= tokens.length;
  const num = (i: number) => Number(tokens[i]);
  if (program === 'array') {
    if (!need(1)) return [...f, missing('n')];
    const n = num(pos);
    f.push({
      state: { cells: cells([pos]), pointers: { pos } },
      message: `Baca token ke-${pos + 1} sebagai n = ${n}. Token ini memberi tahu berapa angka yang menyusul.`,
      line: 3,
      vars: { pos, n },
      question: {
        text: 'Setelah membaca n, token berikutnya yang dibaca adalah...?',
        options: ['n lagi', `isi array (${n} token)`],
        answer: 1,
        why: 'Format "n lalu n angka": token pertama adalah jumlah elemen, bukan elemennya.',
      },
    });
    pos += 1;
    if (!Number.isInteger(n) || n < 0)
      return [
        ...f,
        {
          ...missing('array'),
          message: `n = ${tokens[0]} bukan bilangan bulat tak negatif; format input tidak sesuai.`,
        },
      ];
    if (!need(n)) {
      const got = tokens.length - pos;
      f.push({
        ...missing(`${n} angka array (hanya tersisa ${got})`),
        state: { cells: cells(), pointers: ptr() },
      });
      return f;
    }
    const idx = Array.from({ length: n }, (_, k) => pos + k);
    const arr = idx.map(num);
    f.push({
      state: { cells: cells(idx), pointers: { pos } },
      message: `Ambil ${n} token berikutnya sekaligus sebagai arr = [${arr.join(', ')}].`,
      line: 4,
      vars: { pos, n, arr: `[${arr.join(', ')}]` },
    });
    pos += n;
    f.push({
      state: { cells: cells(), pointers: ptr() },
      message: `pos = ${pos}. ${pos === tokens.length ? 'Semua token terpakai: input habis tepat sesuai format.' : `Masih ada ${tokens.length - pos} token tak terpakai (format tidak cocok dengan data).`}`,
      line: 5,
      vars: { pos, n, arr: `[${arr.join(', ')}]` },
    });
    return f;
  }
  // queries
  if (!need(2)) return [...f, missing('n dan q')];
  const n = num(0);
  const q = num(1);
  f.push({
    state: { cells: cells([0, 1]), pointers: { pos: 0 } },
    message: `Dua token pertama: n = ${n} (panjang array) dan q = ${q} (jumlah query).`,
    line: 2,
    vars: { pos: 0, n, q },
  });
  pos = 2;
  if (!Number.isInteger(n) || !Number.isInteger(q) || n < 0 || q < 0)
    return [...f, missing('format valid')];
  if (!need(n)) return [...f, missing(`${n} angka array`)];
  const aidx = Array.from({ length: n }, (_, k) => pos + k);
  const arr = aidx.map(num);
  f.push({
    state: { cells: cells(aidx), pointers: { pos } },
    message: `Ambil ${n} token sebagai arr = [${arr.join(', ')}].`,
    line: 3,
    vars: { pos, n, q, arr: `[${arr.join(', ')}]` },
  });
  pos += n;
  const qs: string[] = [];
  for (let k = 0; k < q; k++) {
    if (!need(2)) {
      f.push(missing(`query ke-${k + 1}`));
      return f;
    }
    f.push({
      state: { cells: cells([pos, pos + 1]), pointers: { pos } },
      message: `Query ke-${k + 1}: baca sepasang token (l, r) = (${tokens[pos]}, ${tokens[pos + 1]}). Tiap query memakai tepat 2 token.`,
      line: 5,
      vars: { pos, query: k + 1, 'l, r': `(${tokens[pos]}, ${tokens[pos + 1]})` },
    });
    qs.push(`(${tokens[pos]}, ${tokens[pos + 1]})`);
    pos += 2;
  }
  f.push({
    state: { cells: cells(), pointers: ptr() },
    message: `Selesai: ${q} query terbaca. ${pos === tokens.length ? 'Semua token terpakai.' : `Ada ${tokens.length - pos} token berlebih.`}`,
    line: 5,
    vars: { pos, queries: qs.join(' ') || '-' },
  });
  return f;
}
