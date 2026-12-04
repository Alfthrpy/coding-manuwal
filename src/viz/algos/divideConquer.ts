/**
 * Viz f3-01: divide & conquer. 'maxsub' = pohon rekursi Maximum Subarray (jawaban = max(kiri, kanan, lintas tengah)).
 * 'fastpow' = pangkat cepat: eksponen dibelah dua tiap panggilan, jadi hanya log n perkalian.
 */
import type { ArrayData, Frame, Status, TableData, TreeData, TreeNode } from '../types';

export type DcMode = 'maxsub' | 'fastpow';
export const DC_MAXSUB_MAX = 8;
export const DC_POW_MAX_EXP = 30;

export const DC_CODE: Record<DcMode, readonly string[]> = {
  maxsub: [
    'def best(lo, hi):                  # a[lo..hi]',
    '    if lo == hi: return a[lo]',
    '    mid = (lo + hi) // 2',
    '    L, R = best(lo, mid), best(mid + 1, hi)',
    '    C = lintas tengah: sufiks terbaik kiri + prefiks terbaik kanan',
    '    return max(L, R, C)',
  ],
  fastpow: [
    'def power(x, n):',
    '    if n == 0: return 1',
    '    half = power(x, n // 2)',
    '    if n % 2 == 0: return half * half',
    '    return half * half * x',
  ],
};

export type MaxSubScene = { arr: ArrayData; tree: TreeData };
export type MaxSubFrame = Frame<MaxSubScene>;

type RNode = {
  id: string;
  lo: number;
  hi: number;
  kids: RNode[];
  depth: number;
  x: number;
  best?: number;
};

export function bestSubarray(a: number[]): number {
  let best = -Infinity;
  for (let i = 0; i < a.length; i++) {
    let s = 0;
    for (let j = i; j < a.length; j++) {
      s += a[j]!;
      best = Math.max(best, s);
    }
  }
  return best;
}

export function maxSubFrames(a: number[]): MaxSubFrame[] {
  const n = a.length;
  const f: MaxSubFrame[] = [];
  if (n === 0)
    return [
      {
        state: { arr: { cells: [], pointers: {} }, tree: { nodes: [], edges: [] } },
        message: 'Array kosong.',
        vars: {},
      },
    ];
  let count = 0;
  let leaf = 0;
  const build = (lo: number, hi: number, depth: number): RNode => {
    const node: RNode = { id: `r${count++}`, lo, hi, kids: [], depth, x: 0 };
    if (lo === hi) node.x = leaf++;
    else {
      const mid = (lo + hi) >> 1;
      node.kids = [build(lo, mid, depth + 1), build(mid + 1, hi, depth + 1)];
      node.x = (node.kids[0]!.x + node.kids[1]!.x) / 2;
    }
    return node;
  };
  const root = build(0, n - 1, 0);
  let maxDepth = 0;
  const all: RNode[] = [];
  const walk = (r: RNode) => {
    all.push(r);
    maxDepth = Math.max(maxDepth, r.depth);
    r.kids.forEach(walk);
  };
  walk(root);
  const status = new Map<string, Status>();
  const tree = (): TreeData => ({
    nodes: all.map((r): TreeNode => ({
      id: r.id,
      label: r.best !== undefined ? r.best : r.lo === r.hi ? `${r.lo}` : `${r.lo}-${r.hi}`,
      x: n === 1 ? 50 : 8 + (r.x / (leaf - 1)) * 84,
      y: maxDepth === 0 ? 50 : 12 + (r.depth / maxDepth) * 76,
      ...(status.get(r.id) ? { status: status.get(r.id) } : {}),
    })),
    edges: all.flatMap((r) => r.kids.map((k): [string, string] => [r.id, k.id])),
    ariaLabel:
      'Pohon rekursi pembagian array; label berupa rentang indeks, lalu diganti jawaban terbaik rentang itu',
  });
  const arr = (lo: number, hi: number, mid = -1): ArrayData => ({
    cells: a.map((v, i) => ({
      v,
      ...(i >= lo && i <= hi
        ? { status: (mid >= 0 ? (i <= mid ? 'kandidat' : 'banding') : 'kandidat') as Status }
        : {}),
    })),
    pointers: {},
    range: [lo, hi],
  });
  f.push({
    state: { arr: { cells: a.map((v) => ({ v })), pointers: {} }, tree: tree() },
    message: `Subarray terbaik di [0..${n - 1}] adalah salah satu dari tiga: seluruhnya di kiri, seluruhnya di kanan, atau MELINTASI titik tengah. Dua yang pertama adalah soal yang sama tetapi setengah ukuran: rekursi.`,
    line: 1,
    vars: { n },
  });
  const solve = (r: RNode): number => {
    status.set(r.id, 'aktif');
    if (r.lo === r.hi) {
      r.best = a[r.lo]!;
      f.push({
        state: { arr: arr(r.lo, r.hi), tree: tree() },
        message: `Basis: satu elemen [${r.lo}], subarray terbaiknya elemen itu sendiri = ${r.best}.`,
        line: 2,
        vars: { lo: r.lo, hi: r.hi, hasil: r.best },
      });
      status.set(r.id, 'selesai');
      return r.best;
    }
    const mid = (r.lo + r.hi) >> 1;
    f.push({
      state: { arr: arr(r.lo, r.hi, mid), tree: tree() },
      message: `Bagi [${r.lo}..${r.hi}] di tengah (indeks ${mid}): kiri [${r.lo}..${mid}], kanan [${mid + 1}..${r.hi}].`,
      line: 3,
      vars: { lo: r.lo, hi: r.hi, mid },
    });
    const L = solve(r.kids[0]!);
    const R = solve(r.kids[1]!);
    let s = 0,
      bl = -Infinity;
    for (let i = mid; i >= r.lo; i--) {
      s += a[i]!;
      bl = Math.max(bl, s);
    }
    s = 0;
    let br = -Infinity;
    for (let i = mid + 1; i <= r.hi; i++) {
      s += a[i]!;
      br = Math.max(br, s);
    }
    const C = bl + br;
    r.best = Math.max(L, R, C);
    status.set(r.id, 'selesai');
    f.push({
      state: { arr: arr(r.lo, r.hi, mid), tree: tree() },
      message: `Gabung [${r.lo}..${r.hi}]: kiri = ${L}, kanan = ${R}, lintas tengah = (sufiks terbaik kiri ${bl}) + (prefiks terbaik kanan ${br}) = ${C}. Terbaik = ${r.best}.`,
      line: 6,
      vars: { kiri: L, kanan: R, lintas: C, hasil: r.best },
      question: {
        text: `kiri = ${L}, kanan = ${R}, lintas = ${C}. Jawaban untuk rentang ini?`,
        options: [String(r.best), String(L + R), String(Math.max(L, R))].filter(
          (v, i, x) => x.indexOf(v) === i,
        ),
        answer: 0,
        why: 'Jawaban harus salah satu dari tiga kasus; ambil yang terbesar. Kasus lintas tengah wajib dihitung sendiri karena tidak ada di dua subproblem.',
      },
    });
    return r.best;
  };
  const res = solve(root);
  f.push({
    state: {
      arr: { cells: a.map((v) => ({ v, status: 'selesai' as const })), pointers: {} },
      tree: tree(),
    },
    message: `Jawaban akhir = ${res}. ${Math.ceil(Math.log2(n)) + 1} level, tiap level total kerja gabung O(n): O(n log n). (Kadane menyelesaikannya O(n), tetapi pola D&C ini berlaku untuk banyak masalah lain.)`,
    line: 6,
    vars: { jawaban: res },
  });
  return f;
}

export type PowScene = TableData;
export type PowFrame = Frame<PowScene>;

export function fastPowFrames(x: number, e: number): PowFrame[] {
  const f: PowFrame[] = [];
  const calls: { n: number; r?: bigint; mult?: string }[] = [];
  let n = e;
  while (true) {
    calls.push({ n });
    if (n === 0) break;
    n = Math.floor(n / 2);
  }
  const table = (focus: number, desc: number): TableData => ({
    rowHeaders: calls.map((_, i) => `#${i + 1}`),
    colHeaders: ['n', 'hasil', 'perkalian'],
    cells: calls.map((c, i) => [
      i <= desc ? { v: c.n } : {},
      c.r !== undefined
        ? { v: c.r.toString(), status: i === focus ? ('aktif' as const) : undefined }
        : {},
      c.mult ? { v: c.mult } : {},
    ]),
    activeRow: focus,
    rule: 'x^n = (x^(n//2))² bila n genap, (x^(n//2))² · x bila n ganjil',
  });
  f.push({
    state: table(0, 0),
    message: `Hitung ${x}^${e}. Cara naif: ${Math.max(0, e - 1)} perkalian. Gagasan: ${x}^${e} = (${x}^${Math.floor(e / 2)})² ${e % 2 ? `· ${x}` : ''} jadi cukup menghitung setengah eksponen lalu mengkuadratkan.`,
    line: 1,
    vars: { x, n: e },
  });
  for (let i = 1; i < calls.length; i++) {
    f.push({
      state: table(i, i),
      message: `Turun: power(${x}, ${calls[i - 1]!.n}) butuh power(${x}, ${calls[i]!.n}) (eksponen dibagi dua, dibulatkan ke bawah).`,
      line: 3,
      vars: { n: calls[i]!.n, kedalaman: i },
    });
  }
  let mults = 0;
  const last = calls.length - 1;
  calls[last]!.r = 1n;
  f.push({
    state: table(last, last),
    message: 'Basis: eksponen 0, hasilnya 1. Sekarang naik kembali sambil mengalikan.',
    line: 2,
    vars: { hasil: 1 },
  });
  for (let i = last - 1; i >= 0; i--) {
    const half = calls[i + 1]!.r!;
    const odd = calls[i]!.n % 2 === 1;
    const r = half * half * (odd ? BigInt(x) : 1n);
    mults += odd ? 2 : 1;
    calls[i]!.r = r;
    calls[i]!.mult = odd ? `${half}²·${x}` : `${half}²`;
    f.push({
      state: table(i, last),
      message: `Naik: n = ${calls[i]!.n} ${odd ? 'ganjil' : 'genap'}, hasil = ${half}² ${odd ? `· ${x} ` : ''}= ${r}.`,
      line: odd ? 5 : 4,
      vars: { n: calls[i]!.n, hasil: r.toString(), perkalian: mults },
      question: {
        text: `n = ${calls[i]!.n} ${odd ? '(ganjil)' : '(genap)'}, power sebelumnya ${half}. Hasil?`,
        options: [r.toString(), (half * half * (odd ? 1n : BigInt(x))).toString()].filter(
          (v, k, y) => y.indexOf(v) === k,
        ),
        answer: 0,
        why: odd
          ? `Eksponen ganjil: n = 2·(n//2) + 1, jadi ada satu faktor x ekstra.`
          : 'Eksponen genap: n = 2·(n//2), tepat kuadrat dari setengahnya.',
      },
    });
  }
  f.push({
    state: table(0, last),
    message: `${x}^${e} = ${calls[0]!.r}. Hanya ${mults} perkalian, bukan ${Math.max(0, e - 1)}. Kedalaman rekursi = log₂ ${e} + 1 = ${calls.length}. Untuk e = 10⁹ itu cuma ~30 level.`,
    line: 4,
    vars: { jawaban: calls[0]!.r!.toString(), perkalian: mults },
  });
  return f;
}
