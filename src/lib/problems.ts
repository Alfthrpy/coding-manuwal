/** Logika murni untuk daftar latihan (dipakai ProblemList.tsx dan test). */

export interface ProblemItem {
  title: string;
  platform: 'leetcode' | 'hackerrank';
  url: string;
  difficulty: 'easy' | 'medium' | 'hard';
  note?: string | undefined;
  verified?: boolean | undefined;
}

const RANK = { easy: 0, medium: 1, hard: 2 } as const;

export const difficultyLabel = { easy: 'Easy', medium: 'Medium', hard: 'Hard' } as const;
export const platformName = { leetcode: 'LeetCode', hackerrank: 'HackerRank' } as const;
export const platformShort = { leetcode: 'LC', hackerrank: 'HR' } as const;

/** Urut Easy -> Medium -> Hard; urutan asli dipertahankan di dalam tingkat yang sama. */
export function sortProblems<T extends Pick<ProblemItem, 'difficulty'>>(
  problems: readonly T[],
): T[] {
  return problems
    .map((p, i) => ({ p, i }))
    .sort((a, b) => RANK[a.p.difficulty] - RANK[b.p.difficulty] || a.i - b.i)
    .map(({ p }) => p);
}

export function countDone(
  problems: readonly Pick<ProblemItem, 'url'>[],
  done: Record<string, string>,
): number {
  return problems.filter((p) => p.url in done).length;
}

export function summaryText(done: number, total: number): string {
  if (total === 0) return 'Belum ada latihan.';
  if (done === total) return `Semua ${total} latihan dicentang.`;
  return `${done} dari ${total} dicentang.`;
}

export function openLabel(p: Pick<ProblemItem, 'title' | 'platform'>): string {
  return `Buka soal ${p.title} di ${platformName[p.platform]}, tab baru`;
}

/** Hanya http(s) yang boleh jadi tautan keluar. */
export function isSafeUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}
