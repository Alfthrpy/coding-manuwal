/** Demo kecil tiap view primitif untuk halaman /dev/viz/. Bukan viz lesson. */
import Player from './Player';
import ArrayView from './ArrayView';
import StackView from './StackView';
import GridView from './GridView';
import TableView from './TableView';
import TreeView from './TreeView';
import GraphView from './GraphView';
import { layoutBinaryTree } from '../../viz/helpers';
import type {
  ArrayData,
  Frame,
  GraphData,
  GridData,
  StackData,
  Status,
  TableData,
  TreeData,
} from '../../viz/types';

// ---- Array: binary search ----
const sorted = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
function bsFrames(): Frame<ArrayData>[] {
  const mk = (lo: number, hi: number, mid: number, found = false): ArrayData => ({
    cells: sorted.map((v, i) => {
      const status: Status | undefined =
        found && i === mid
          ? 'selesai'
          : i === mid
            ? 'banding'
            : i < lo || i > hi
              ? 'buang'
              : undefined;
      return status ? { v, status } : { v };
    }),
    pointers: { lo, hi, mid },
    moved: ['mid'],
    range: [lo, hi],
  });
  return [
    {
      state: mk(0, 9, 4),
      message: 'Cek tengah: 16. Target 23 lebih besar, jadi buang bagian kiri.',
    },
    {
      state: mk(5, 9, 7),
      message: 'Cek tengah: 56. Target 23 lebih kecil, jadi buang bagian kanan.',
    },
    { state: mk(5, 6, 5), message: 'Cek tengah: 23.' },
    { state: mk(5, 6, 5, true), message: 'Sama dengan target. Ketemu di indeks 5.' },
  ];
}

// ---- Stack ----
function stackFrames(): Frame<StackData>[] {
  const s = (ids: [string, number, Status?][]): StackData => ({
    items: ids.map(([id, v, status]) => (status ? { id, v, status } : { id, v })),
  });
  return [
    { state: s([]), message: 'Stack kosong.' },
    { state: s([['a', 3, 'aktif']]), message: 'Push 3. Elemen baru selalu di atas.' },
    {
      state: s([
        ['a', 3],
        ['b', 7, 'aktif'],
      ]),
      message: 'Push 7. Sekarang 7 yang paling atas.',
    },
    {
      state: s([
        ['a', 3],
        ['b', 7, 'buang'],
      ]),
      message: 'Pop: 7 keluar duluan (terakhir masuk, pertama keluar).',
    },
    { state: s([['a', 3, 'aktif']]), message: 'Kembali ke 3 di puncak.' },
  ];
}

// ---- Grid: BFS gelombang ----
function gridFrames(): Frame<GridData>[] {
  const walls = new Set(['1,1', '1,2', '2,1']);
  const dist: Record<string, number> = { '0,0': 0 };
  const waves: string[][] = [['0,0']];
  while (true) {
    const next: string[] = [];
    for (const k of waves[waves.length - 1]!) {
      const [r, c] = k.split(',').map(Number) as [number, number];
      for (const [dr, dc] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ] as const) {
        const nr = r + dr;
        const nc = c + dc;
        const nk = `${nr},${nc}`;
        if (nr < 0 || nc < 0 || nr > 3 || nc > 4 || walls.has(nk) || nk in dist) continue;
        dist[nk] = waves.length;
        next.push(nk);
      }
    }
    if (!next.length) break;
    waves.push(next);
  }
  return waves.map((frontier, w) => ({
    state: {
      cells: Array.from({ length: 4 }, (_, r) =>
        Array.from({ length: 5 }, (_, c) => {
          const k = `${r},${c}`;
          if (walls.has(k)) return { wall: true };
          const d = dist[k];
          if (d === undefined || d > w) return {};
          return { v: d, status: (d === w ? 'aktif' : 'selesai') as Status };
        }),
      ),
    },
    message:
      w === 0
        ? 'Mulai dari pojok kiri atas, jarak 0.'
        : `Gelombang ${w}: ${frontier.length} sel baru, jaraknya ${w}.`,
  }));
}

// ---- Tabel DP: jumlah langkah naik tangga ----
function tableFrames(): Frame<TableData>[] {
  const a = 'ABC';
  const b = 'ACB';
  const L: number[][] = Array.from({ length: 4 }, () => Array(4).fill(0));
  const base = (): TableData => ({
    rowHeaders: ['', ...a.split('')],
    colHeaders: ['', ...b.split('')],
    cells: Array.from({ length: 4 }, () => Array.from({ length: 4 }, () => ({}))),
    rule: 'jika sama: L[i][j] = L[i-1][j-1] + 1, selain itu max(atas, kiri)',
  });
  const frames: Frame<TableData>[] = [];
  const filled: { r: number; c: number; v: number }[] = [];
  for (let i = 0; i <= 3; i++)
    for (let j = 0; j <= 3; j++) {
      if (i === 0 || j === 0) L[i]![j] = 0;
      else
        L[i]![j] =
          a[i - 1] === b[j - 1] ? L[i - 1]![j - 1]! + 1 : Math.max(L[i - 1]![j]!, L[i]![j - 1]!);
      filled.push({ r: i, c: j, v: L[i]![j]! });
      if (i === 0 || j === 0) continue;
      const t = base();
      for (const f of filled) t.cells[f.r]![f.c] = { v: f.v };
      const same = a[i - 1] === b[j - 1];
      t.cells[i]![j] = {
        v: L[i]![j]!,
        status: 'aktif',
        from: same ? 'diag' : L[i - 1]![j]! >= L[i]![j - 1]! ? 'up' : 'left',
      };
      const [sr, sc] = same
        ? [i - 1, j - 1]
        : L[i - 1]![j]! >= L[i]![j - 1]!
          ? [i - 1, j]
          : [i, j - 1];
      t.cells[sr!]![sc!] = { v: L[sr!]![sc!]!, status: 'banding' };
      t.activeRow = i;
      t.activeCol = j;
      frames.push({
        state: t,
        message: same
          ? `${a[i - 1]} sama dengan ${b[j - 1]}: ambil diagonal + 1 = ${L[i]![j]}.`
          : `${a[i - 1]} beda dengan ${b[j - 1]}: ambil yang lebih besar dari atas dan kiri = ${L[i]![j]}.`,
      });
    }
  return frames;
}

// ---- Tree: inorder BST ----
function treeFrames(): Frame<TreeData>[] {
  const { nodes, edges } = layoutBinaryTree([4, 2, 6, 1, 3, 5, 7]);
  const order = [...nodes].sort((p, q) => p.x - q.x);
  return order.map((n, k) => ({
    state: {
      nodes: nodes.map((m) => {
        const idx = order.findIndex((o) => o.id === m.id);
        return idx < k
          ? { ...m, status: 'selesai' as Status, order: idx + 1 }
          : idx === k
            ? { ...m, status: 'aktif' as Status, order: k + 1 }
            : m;
      }),
      edges,
      ariaLabel: `BST 7 simpul, kunjungan inorder sampai simpul ${n.label}`,
    },
    message: `Kunjungi ${n.label}. Inorder pada BST selalu menghasilkan urutan naik.`,
  }));
}

// ---- Graph: relaksasi sisi ----
function graphFrames(): Frame<GraphData>[] {
  const base: GraphData['nodes'] = [
    { id: 'A', label: 'A', x: 10, y: 50, dist: 0 },
    { id: 'B', label: 'B', x: 38, y: 15, dist: '∞' },
    { id: 'C', label: 'C', x: 38, y: 85, dist: '∞' },
    { id: 'D', label: 'D', x: 90, y: 50, dist: '∞' },
  ];
  const mk = (nodes: GraphData['nodes'], edges: GraphData['edges']): GraphData => ({
    nodes,
    edges,
    ariaLabel: 'Graph 4 simpul, jarak dari A',
  });
  const plain = [
    { a: 'A', b: 'B', w: 3 },
    { a: 'A', b: 'C', w: 2 },
    { a: 'B', b: 'D', w: 5 },
    { a: 'C', b: 'D', w: 9 },
  ];
  const upd = (patch: Record<string, Partial<GraphData['nodes'][number]>>) =>
    base.map((n) => ({ ...n, ...(patch[n.id] ?? {}) }));
  return [
    {
      state: mk(upd({ A: { status: 'aktif' } }), plain),
      message: 'Mulai di A, jarak 0. Jarak lain belum diketahui.',
    },
    {
      state: mk(
        upd({ A: { status: 'selesai' }, B: { status: 'banding' } }),
        plain.map((x) => (x.b === 'B' ? { ...x, mark: 'cek' as const } : x)),
      ),
      message: 'Cek A→B: 0 + 3 = 3, lebih kecil dari ∞.',
    },
    {
      state: mk(
        upd({ A: { status: 'selesai' }, B: { status: 'aktif', dist: 3 } }),
        plain.map((x) => (x.b === 'B' ? { ...x, mark: 'path' as const } : x)),
      ),
      message: 'Jarak B jadi 3.',
    },
    {
      state: mk(
        upd({
          A: { status: 'selesai' },
          B: { status: 'selesai', dist: 3 },
          D: { status: 'aktif', dist: 8 },
        }),
        plain.map((x) =>
          (x.a === 'A' && x.b === 'B') || (x.a === 'B' && x.b === 'D')
            ? { ...x, mark: 'path' as const }
            : x,
        ),
      ),
      message: 'Lewat B ke D: 3 + 5 = 8. Jarak D jadi 8.',
    },
  ];
}

export default function VizDemos() {
  return (
    <>
      <h2>ArrayView (binary search)</h2>
      <Player
        title="ArrayView"
        summary="target 23"
        frames={bsFrames()}
        render={(f) => <ArrayView data={f.state} />}
        legend={['banding', 'buang', 'selesai']}
      />
      <h2>StackView</h2>
      <Player
        title="StackView"
        frames={stackFrames()}
        render={(f) => <StackView data={f.state} />}
        legend={['aktif', 'buang']}
      />
      <h2>GridView (BFS)</h2>
      <Player
        title="GridView"
        frames={gridFrames()}
        render={(f) => <GridView data={f.state} label="Grid 4 × 5 dengan 3 dinding" />}
        legend={['aktif', 'selesai']}
      />
      <h2>TableView (DP)</h2>
      <Player
        title="TableView"
        summary="LCS ABC, ACB"
        frames={tableFrames()}
        render={(f) => <TableView data={f.state} />}
        legend={['aktif', 'banding']}
      />
      <h2>TreeView (inorder)</h2>
      <Player
        title="TreeView"
        frames={treeFrames()}
        render={(f) => <TreeView data={f.state} />}
        legend={['aktif', 'selesai']}
      />
      <h2>GraphView (jarak terpendek)</h2>
      <Player
        title="GraphView"
        summary="dari A"
        frames={graphFrames()}
        render={(f) => <GraphView data={f.state} />}
        legend={['aktif', 'banding', 'selesai']}
      />
    </>
  );
}
