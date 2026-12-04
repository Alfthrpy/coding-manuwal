/**
 * Backtracking: pohon keputusan subsets / permutasi yang dibangun bertahap.
 * Fungsi murni penghasil frame; UI di src/components/viz/BacktrackingViz.tsx.
 *
 * Asumsi: `nums` berisi angka berbeda (UI memvalidasi). Posisi simpul dihitung dari pohon penuh
 * di awal, jadi simpul tidak bergeser saat pohon "tumbuh".
 */
import type { Frame, Status, TreeData, TreeNode } from '../types';

export type BacktrackMode = 'subsets' | 'permutations';
export type BacktrackFrame = Frame<TreeData>;

/** Batas ukuran supaya pohon terbaca di mobile (subsets 2^n simpul, permutasi sampai n! * e simpul). */
export const BACKTRACK_MAX: Record<BacktrackMode, number> = { subsets: 4, permutations: 3 };

export const BACKTRACK_CODE: Record<BacktrackMode, readonly string[]> = {
  subsets: [
    'def backtrack(start):',
    '    result.append(path[:])',
    '    for i in range(start, len(nums)):',
    '        path.append(nums[i])      # choose',
    '        backtrack(i + 1)          # explore',
    '        path.pop()                # unchoose',
  ],
  permutations: [
    'def backtrack():',
    '    if len(path) == n:',
    '        result.append(path[:]); return',
    '    for i in range(n):',
    '        if used[i]: continue',
    '        used[i] = True; path.append(nums[i])   # choose',
    '        backtrack()                            # explore',
    '        path.pop(); used[i] = False            # unchoose',
  ],
};

type TNode = {
  id: string;
  label: string;
  path: number[];
  /** angka yang dicoba dari simpul ini, urut seperti di loop */
  options: number[];
  children: TNode[];
  depth: number;
  x: number;
  y: number;
};

const fmt = (p: number[]): string => `[${p.join(', ')}]`;

/** Bangun pohon keputusan penuh + posisinya (persen). */
function buildTree(nums: number[], mode: BacktrackMode): TNode {
  const n = nums.length;
  let counter = 0;
  const make = (label: string, path: number[], depth: number, options: number[]): TNode => ({
    id: `n${counter++}`,
    label,
    path,
    options,
    children: [],
    depth,
    x: 0,
    y: 0,
  });

  const used: boolean[] = new Array<boolean>(n).fill(false);
  const optionsAt = (start: number): number[] =>
    mode === 'subsets' ? nums.slice(start) : nums.filter((_, i) => !used[i]);

  const root = make('∅', [], 0, optionsAt(0));
  const grow = (node: TNode, start: number): void => {
    for (let i = mode === 'subsets' ? start : 0; i < n; i++) {
      if (mode === 'permutations' && used[i]) continue;
      if (mode === 'permutations') used[i] = true;
      const v = nums[i]!;
      const child = make(String(v), [...node.path, v], node.depth + 1, optionsAt(i + 1));
      node.children.push(child);
      grow(child, i + 1);
      if (mode === 'permutations') used[i] = false;
    }
  };
  grow(root, 0);

  // x: daun berjajar rata, simpul dalam di tengah anak-anaknya. y: kedalaman.
  const leaves: TNode[] = [];
  let maxDepth = 0;
  const collect = (nd: TNode): void => {
    maxDepth = Math.max(maxDepth, nd.depth);
    if (nd.children.length === 0) leaves.push(nd);
    nd.children.forEach(collect);
  };
  collect(root);
  leaves.forEach((l, i) => {
    l.x = leaves.length === 1 ? 50 : 6 + (i / (leaves.length - 1)) * 88;
  });
  const place = (nd: TNode): void => {
    nd.children.forEach(place);
    if (nd.children.length) {
      nd.x = nd.children.reduce((s, c) => s + c.x, 0) / nd.children.length;
    }
    nd.y = maxDepth === 0 ? 50 : 10 + (nd.depth / maxDepth) * 80;
  };
  place(root);
  return root;
}

/** Hasil akhir (urutan sama dengan kunjungan DFS). Dipakai test sebagai pembanding. */
export function backtrackingResults(nums: number[], mode: BacktrackMode): number[][] {
  const out: number[][] = [];
  const walk = (nd: TNode): void => {
    if (mode === 'subsets' || nd.path.length === nums.length) out.push(nd.path);
    nd.children.forEach(walk);
  };
  walk(buildTree(nums, mode));
  return out;
}

export function backtrackingFrames(nums: number[], mode: BacktrackMode): BacktrackFrame[] {
  const n = nums.length;
  const root = buildTree(nums, mode);
  const unit = mode === 'subsets' ? 'subset' : 'permutasi';
  const L =
    mode === 'subsets'
      ? { record: 2, choose: 4, unchoose: 6 }
      : { record: 3, choose: 6, unchoose: 8 };

  const frames: BacktrackFrame[] = [];
  const revealed: TNode[] = [];
  const order = new Map<string, number>();
  const done = new Set<string>();
  const stack: TNode[] = []; // simpul dari root sampai posisi sekarang
  let count = 0; // jumlah hasil yang sudah dicatat

  const snapshot = (): TreeData => {
    const onPath = new Set(stack.map((s) => s.id));
    const current = stack[stack.length - 1]?.id;
    const nodes: TreeNode[] = revealed.map((nd) => {
      let status: Status | undefined;
      if (nd.id === current) status = 'aktif';
      else if (onPath.has(nd.id)) status = 'kandidat';
      else if (done.has(nd.id)) status = 'selesai';
      const base: TreeNode = { id: nd.id, label: nd.label, x: nd.x, y: nd.y };
      const o = order.get(nd.id);
      return { ...base, ...(status ? { status } : {}), ...(o ? { order: o } : {}) };
    });
    const ids = new Set(revealed.map((r) => r.id));
    const edges: [string, string][] = [];
    for (const nd of revealed)
      for (const c of nd.children) if (ids.has(c.id)) edges.push([nd.id, c.id]);
    return {
      nodes,
      edges,
      ariaLabel: `Pohon keputusan ${unit}, ${revealed.length} simpul terlihat`,
    };
  };

  const recorded = (nd: TNode): boolean => mode === 'subsets' || nd.path.length === n;

  const optionQuestion = (nd: TNode) =>
    nd.options.length >= 2 && nd.children.length > 0
      ? {
          text: `Dari path ${fmt(nd.path)}, angka mana yang dicoba berikutnya?`,
          options: nd.options.map(String),
          answer: 0,
          why:
            mode === 'subsets'
              ? `Loop jalan dari kiri ke kanan, mulai dari indeks start. Angka paling kiri yang belum dilewati dicoba dulu. Angka di kiri path tidak ikut dicoba lagi, itu yang mencegah subset kembar.`
              : `Loop mencoba angka dari kiri ke kanan yang belum dipakai (used). Jadi ${nd.options[0]} dicoba lebih dulu.`,
        }
      : undefined;

  const visit = (nd: TNode, parent: TNode | null): void => {
    revealed.push(nd);
    order.set(nd.id, order.size + 1);
    stack.push(nd);
    const rec = recorded(nd);
    if (rec) count++;
    const isLeaf = nd.children.length === 0;
    const q = optionQuestion(nd);
    let message: string;
    if (parent === null) {
      message =
        mode === 'subsets'
          ? `Mulai dari path kosong ${fmt(nd.path)}. Path ini dicatat sebagai subset pertama (subset kosong).`
          : `Mulai dari path kosong ${fmt(nd.path)}. Permutasi baru dicatat saat path berisi semua ${n} angka.`;
    } else if (mode === 'subsets') {
      message = `Pilih ${nd.label}: path jadi ${fmt(nd.path)}. Path ini dicatat sebagai satu subset.`;
    } else if (rec) {
      message = `Pilih ${nd.label}: path jadi ${fmt(nd.path)} dan sudah berisi semua angka. Dicatat sebagai satu permutasi.`;
    } else {
      message = `Pilih ${nd.label}: path jadi ${fmt(nd.path)}. Belum penuh, lanjut memilih angka berikutnya.`;
    }
    frames.push({
      state: snapshot(),
      message,
      line:
        parent === null
          ? mode === 'subsets'
            ? L.record
            : 1
          : rec && mode === 'permutations'
            ? L.record
            : L.choose,
      vars: { path: fmt(nd.path), 'jumlah hasil': count },
      ...(q ? { question: q } : {}),
    });

    for (const c of nd.children) visit(c, nd);

    if (parent !== null) {
      stack.pop();
      done.add(nd.id);
      frames.push({
        state: snapshot(),
        message: isLeaf
          ? `Tidak ada pilihan lagi dari ${fmt(nd.path)}. Buang ${nd.label} dari path (pop), kembali ke ${fmt(parent.path)}.`
          : `Semua cabang dari ${fmt(nd.path)} sudah dicoba. Buang ${nd.label} dari path (pop), kembali ke ${fmt(parent.path)}.`,
        line: L.unchoose,
        vars: { path: fmt(parent.path), 'jumlah hasil': count },
      });
    }
  };

  visit(root, null);

  stack.pop();
  done.add(root.id);
  const results = backtrackingResults(nums, mode);
  frames.push({
    state: snapshot(),
    message: `Semua cabang sudah dicoba. Hasil: ${count} ${unit}.`,
    line: mode === 'subsets' ? 3 : 4,
    vars: { path: '[]', 'jumlah hasil': count, hasil: results.map(fmt).join(' ') },
  });
  return frames;
}
