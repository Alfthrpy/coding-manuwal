/** Fase kurikulum (PLAN §8): kode, nama pendek, folder, jumlah lesson. */
export interface Phase {
  code: string;
  name: string;
  slug: string;
  lessons: number;
}

export const phases: Phase[] = [
  { code: 'F0', name: 'Fondasi', slug: 'fase-0-fondasi', lessons: 6 },
  { code: 'F1', name: 'Struktur linear', slug: 'fase-1-linear', lessons: 9 },
  { code: 'F2', name: 'Searching & sorting', slug: 'fase-2-search-sort', lessons: 4 },
  { code: 'F3', name: 'Backtracking', slug: 'fase-3-backtracking', lessons: 3 },
  { code: 'F4', name: 'Tree', slug: 'fase-4-tree', lessons: 5 },
  { code: 'F5', name: 'Graph', slug: 'fase-5-graph', lessons: 7 },
  { code: 'F6', name: 'Greedy', slug: 'fase-6-greedy', lessons: 3 },
  { code: 'F7', name: 'Dynamic programming', slug: 'fase-7-dp', lessons: 10 },
  { code: 'F8', name: 'Advanced', slug: 'fase-8-advanced', lessons: 8 },
  { code: 'F9', name: 'Strategi', slug: 'fase-9-strategi', lessons: 4 },
];

export const totalLessons = phases.reduce((n, p) => n + p.lessons, 0);

/** Lebar kolom papan = fase terpanjang. */
export const boardColumns = Math.max(...phases.map((p) => p.lessons));
