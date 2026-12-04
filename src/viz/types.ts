/** Tipe bersama sistem visualisasi. Acuan: PLAN §6 dan docs/DESIGN.md §6.6, §6.11. */

/**
 * Status elemen (sama di semua view). Tanpa status = belum diproses.
 * - aktif: baru berubah / sedang diproses
 * - banding: sedang dibandingkan di langkah ini
 * - buang: sudah dieliminasi
 * - selesai: jawaban / nilai final
 * - kandidat: masih mungkin jadi jawaban
 */
export type Status = 'kandidat' | 'aktif' | 'banding' | 'buang' | 'selesai';

/** Pertanyaan "Tebak dulu" yang menempel pada satu frame. */
export type Question = {
  text: string;
  options: string[];
  /** indeks opsi yang benar */
  answer: number;
  /** penjelasan yang sama ditampilkan untuk jawaban benar maupun salah */
  why: string;
};

/**
 * Satu langkah visualisasi. `S` = data khusus view (mis. `ArrayData`).
 * Algoritma adalah fungsi murni `(input) => Frame<S>[]` di `src/viz/algos/*.ts`.
 */
export type Frame<S> = {
  state: S;
  /** Satu kalimat penjelasan, bahasa Indonesia, konkret. */
  message: string;
  /** Baris kode (1-based) yang disorot di panel Detail. */
  line?: number;
  /** Panel variabel (Detail). Nilai yang berubah dari frame sebelumnya ditandai otomatis. */
  vars?: Record<string, unknown>;
  question?: Question;
};

// ---- Data per view ----

export type Cell = {
  v: string | number;
  status?: Status;
};

export type ArrayData = {
  cells: Cell[];
  /** nama pointer -> indeks. Indeks di luar array disembunyikan. */
  pointers: Record<string, number>;
  /** pointer yang baru bergeser di langkah ini (isi oranye) */
  moved?: string[];
  /** rentang kandidat [dari, sampai] inklusif; digambar sebagai garis di bawah sel */
  range?: [number, number] | null;
};

export type StackItem = { id: string; v: string | number; status?: Status };
export type StackData = { items: StackItem[]; topLabel?: string };

export type GridCell = { v?: string | number; status?: Status; wall?: boolean };
export type GridData = { cells: GridCell[][] };

export type TableCell = {
  v?: string | number;
  status?: Status;
  /** arah sumber nilai: panah kecil di sel */
  from?: 'diag' | 'up' | 'left';
};
export type TableData = {
  rowHeaders: string[];
  colHeaders: string[];
  cells: TableCell[][];
  activeRow?: number;
  activeCol?: number;
  /** aturan rekurens, ditulis di bawah tabel */
  rule?: string;
};

export type TreeNode = {
  id: string;
  label: string | number;
  /** posisi dalam persen 0..100 */
  x: number;
  y: number;
  status?: Status;
  /** urutan kunjungan, ditampilkan kecil di samping simpul */
  order?: number;
};
export type TreeData = { nodes: TreeNode[]; edges: [string, string][]; ariaLabel?: string };

export type GraphNode = TreeNode & { dist?: string | number };
export type GraphEdge = {
  a: string;
  b: string;
  w?: number;
  /** cek: sedang diperiksa; path: bagian pohon jalur */
  mark?: 'cek' | 'path';
};
export type GraphData = { nodes: GraphNode[]; edges: GraphEdge[]; ariaLabel?: string };

// ---- Data view tambahan (batang dan linked list) ----

export type Bar = { v: number; status?: Status };
export type BarsData = {
  bars: Bar[];
  /** nama penanda -> indeks batang (ditulis di bawah batang) */
  pointers?: Record<string, number>;
  /** rentang yang sedang dikerjakan [dari, sampai] inklusif, digambar sebagai pita di bawah */
  range?: [number, number] | null;
  /** buffer sementara (mis. hasil merge) ditampilkan sebagai baris kecil di bawah */
  aux?: (number | null)[];
  auxLabel?: string;
};

export type ListNodeData = { v: string | number; status?: Status };
export type ListData = {
  nodes: ListNodeData[];
  /** next[i] = indeks node tujuan panah dari node i; null/n = menuju null */
  next: (number | null)[];
  /** nama pointer -> indeks node; null = menunjuk ke null (kotak ∅ di kanan) */
  pointers: Record<string, number | null>;
  /** node yang tak terhubung lagi dari head (mis. sudah dipindah ke list hasil) digambar redup */
  ariaLabel?: string;
};
