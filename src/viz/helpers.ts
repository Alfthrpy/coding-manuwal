/** Helper murni untuk viz (di-test di helpers.test.ts). */
import type { Status, TreeNode } from './types';

export const clamp = (n: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, n));

export const STATUS_WORD: Record<Status, string> = {
  kandidat: 'masih mungkin',
  aktif: 'aktif',
  banding: 'dibandingkan',
  buang: 'dibuang',
  selesai: 'selesai',
};

/** Teks untuk pembaca layar: "indeks 4, 11, dibandingkan, pointer R". */
export function cellLabel(
  index: number,
  v: string | number,
  status?: Status,
  pointers: string[] = [],
): string {
  const parts = [`indeks ${index}`, String(v)];
  if (status) parts.push(STATUS_WORD[status]);
  if (pointers.length) parts.push(`pointer ${pointers.join(' dan ')}`);
  return parts.join(', ');
}

export type PointerPlacement = { name: string; index: number; level: number };

/** Pointer di indeks sama ditumpuk (level 0 paling dekat sel). Indeks di luar [0, n) dibuang. */
export function placePointers(pointers: Record<string, number>, n: number): PointerPlacement[] {
  const used = new Map<number, number>();
  const out: PointerPlacement[] = [];
  for (const [name, index] of Object.entries(pointers)) {
    if (!Number.isInteger(index) || index < 0 || index >= n) continue;
    const level = used.get(index) ?? 0;
    used.set(index, level + 1);
    out.push({ name, index, level });
  }
  return out;
}

export function maxPointerLevel(p: PointerPlacement[]): number {
  return p.reduce((m, x) => Math.max(m, x.level), 0);
}

/** Indeks frame baru untuk tombol keyboard, atau null bila bukan tombol navigasi. */
export function keyTarget(key: string, index: number, length: number): number | null {
  const last = Math.max(0, length - 1);
  switch (key) {
    case 'ArrowLeft':
      return clamp(index - 1, 0, last);
    case 'ArrowRight':
      return clamp(index + 1, 0, last);
    case 'Home':
      return 0;
    case 'End':
      return last;
    default:
      return null;
  }
}

export const SPEEDS = [
  { label: '0,5×', ms: 1600 },
  { label: '1×', ms: 800 },
  { label: '2×', ms: 400 },
] as const;

export const easeOutCubic = (t: number): number => 1 - Math.pow(1 - clamp(t, 0, 1), 3);

/** Nilai antara `from` dan `to` pada progres t (0..1) dengan easing. Bukan angka: langsung `to`. */
export function tween(from: unknown, to: unknown, t: number): unknown {
  if (typeof from !== 'number' || typeof to !== 'number') return to;
  if (t >= 1) return to;
  const v = from + (to - from) * easeOutCubic(t);
  return Number.isInteger(from) && Number.isInteger(to) ? Math.round(v) : v;
}

/** Kunci variabel yang nilainya berubah dibanding frame sebelumnya (frame pertama: kosong). */
export function changedVars(
  prev: Record<string, unknown> | undefined,
  cur: Record<string, unknown> | undefined,
): string[] {
  if (!prev || !cur) return [];
  return Object.keys(cur).filter((k) => JSON.stringify(prev[k]) !== JSON.stringify(cur[k]));
}

export function formatVar(v: unknown): string {
  if (v === undefined) return '–';
  if (v === null) return 'null';
  if (typeof v === 'string') return v;
  if (typeof v === 'number' || typeof v === 'boolean') return String(v);
  return JSON.stringify(v);
}

// ---- Parsing input form ----

export type Parsed<T> = { ok: true; value: T } | { ok: false; error: string };

export type ListOptions = { max?: number; sorted?: boolean; min?: number };

/** "1, 3 4;6" -> [1,3,4,6]. Validasi: bilangan bulat, batas jumlah, terurut naik (opsional). */
export function parseNumberList(text: string, opts: ListOptions = {}): Parsed<number[]> {
  const max = opts.max ?? 20;
  const parts = text
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const values: number[] = [];
  for (const p of parts) {
    if (!/^-?\d+$/.test(p))
      return { ok: false, error: `"${p}" bukan bilangan bulat. Pakai angka dipisah koma.` };
    const n = Number(p);
    if (!Number.isSafeInteger(n) || Math.abs(n) > 999_999) {
      return { ok: false, error: `${p} terlalu besar. Pakai angka sampai 999.999.` };
    }
    values.push(n);
  }
  if (values.length > max)
    return { ok: false, error: `Terlalu banyak angka (${values.length}). Maksimal ${max}.` };
  if (opts.min !== undefined && values.length < opts.min)
    return { ok: false, error: `Isi minimal ${opts.min} angka.` };
  if (opts.sorted) {
    for (let i = 1; i < values.length; i++) {
      if (values[i]! < values[i - 1]!) {
        return {
          ok: false,
          error: `Angka harus terurut naik: ${values[i]} muncul setelah ${values[i - 1]}. Urutkan dulu atau hapus angka itu.`,
        };
      }
    }
  }
  return { ok: true, value: values };
}

export function parseInteger(text: string, label = 'Angka'): Parsed<number> {
  const t = text.trim();
  if (!/^-?\d+$/.test(t)) return { ok: false, error: `${label} harus bilangan bulat.` };
  const n = Number(t);
  if (!Number.isSafeInteger(n) || Math.abs(n) > 9_999_999)
    return { ok: false, error: `${label} terlalu besar.` };
  return { ok: true, value: n };
}

// ---- Layout pohon ----

/**
 * Pohon biner dari array level-order (`null` = tidak ada anak), gaya LeetCode.
 * x = urutan inorder dipetakan ke 6..94, y = kedalaman dipetakan ke 10..90 (persen).
 */
export function layoutBinaryTree(level: (number | string | null)[]): {
  nodes: TreeNode[];
  edges: [string, string][];
} {
  type N = { id: string; label: number | string; left?: N; right?: N };
  const first = level[0];
  if (first === null || first === undefined) return { nodes: [], edges: [] };
  const root: N = { id: 'n0', label: first };
  const queue: N[] = [root];
  let i = 1;
  while (queue.length && i < level.length) {
    const cur = queue.shift()!;
    for (const side of ['left', 'right'] as const) {
      if (i >= level.length) break;
      const v = level[i];
      const id = `n${i}`;
      i++;
      if (v !== null && v !== undefined) {
        const child: N = { id, label: v };
        cur[side] = child;
        queue.push(child);
      }
    }
  }
  const order: { n: N; depth: number }[] = [];
  let maxDepth = 0;
  const walk = (n: N | undefined, d: number) => {
    if (!n) return;
    walk(n.left, d + 1);
    order.push({ n, depth: d });
    maxDepth = Math.max(maxDepth, d);
    walk(n.right, d + 1);
  };
  walk(root, 0);
  const count = order.length;
  const nodes: TreeNode[] = order.map(({ n, depth }, idx) => ({
    id: n.id,
    label: n.label,
    x: count === 1 ? 50 : 6 + (idx / (count - 1)) * 88,
    y: maxDepth === 0 ? 50 : 10 + (depth / maxDepth) * 80,
  }));
  const edges: [string, string][] = [];
  const collect = (n: N) => {
    for (const c of [n.left, n.right]) {
      if (c) {
        edges.push([n.id, c.id]);
        collect(c);
      }
    }
  };
  collect(root);
  return { nodes, edges };
}

/** Titik tengah dua titik (persen), untuk menaruh bobot sisi. */
export function midpoint(
  a: { x: number; y: number },
  b: { x: number; y: number },
): { x: number; y: number } {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

/** Matriks rows × cols. */
export function makeGrid<T>(rows: number, cols: number, fill: () => T): T[][] {
  return Array.from({ length: rows }, () => Array.from({ length: cols }, fill));
}

/** Panah kecil untuk sumber nilai sel DP. */
export const FROM_ARROW = { diag: '↘', up: '↓', left: '→' } as const;
