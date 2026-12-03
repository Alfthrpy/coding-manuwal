/** Helper murni untuk scaffold lesson dan validasi frontmatter (dipakai scripts/*.mjs dan test). */
import { parse } from 'yaml';

export const PHASE_DIRS = [
  'fase-0-fondasi',
  'fase-1-linear',
  'fase-2-search-sort',
  'fase-3-backtracking',
  'fase-4-tree',
  'fase-5-graph',
  'fase-6-greedy',
  'fase-7-dp',
  'fase-8-advanced',
  'fase-9-strategi',
] as const;

export interface LessonId {
  id: string;
  phase: number;
  num: number;
  nn: string;
}

export function parseLessonId(id: string): LessonId {
  const m = /^f(\d)-(\d{2})$/.exec(id);
  if (!m) throw new Error(`ID lesson tidak valid: "${id}" (format: f<fase>-<nn>, mis. f1-04)`);
  return { id, phase: Number(m[1]), num: Number(m[2]), nn: m[2] as string };
}

export function slugToSnake(slug: string): string {
  return slug.replace(/-/g, '_');
}

export function slugToTitle(slug: string): string {
  return slug
    .split('-')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function validateSlug(slug: string): void {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`Slug tidak valid: "${slug}" (huruf kecil, angka, tanda minus)`);
  }
}

export interface Scaffold {
  mdxPath: string;
  snippetDir: string;
  content: string;
}

export function scaffoldLesson(idStr: string, slug: string, title?: string): Scaffold {
  const { id, phase, num, nn } = parseLessonId(idStr);
  validateSlug(slug);
  const t = title ?? slugToTitle(slug);
  const snippetDir = `snippets/f${phase}/${slugToSnake(slug)}`;
  const content = `---
title: ${JSON.stringify(t)}
description: TODO satu kalimat ringkasan lesson.
sidebar:
  order: ${num}
lesson:
  id: ${id}
  phase: ${phase}
  level: dasar
  minutes: 60
  prereq: []
  tags: []
signals:
  - "TODO ciri-ciri soal yang mengarah ke teknik ini"
problems: []
---

{/* Lihat docs/LESSON_TEMPLATE.mdx untuk anatomi 8 bagian dan impor komponen. Snippet: ${snippetDir}/ */}

## Intuisi

TODO

## Visualisasi

TODO

## Sinyal di soal

TODO

## Template

TODO

## Kompleksitas

TODO

## Jebakan

TODO

## Contoh dibedah

TODO

## Latihan

TODO
`;
  return {
    mdxPath: `src/content/docs/${PHASE_DIRS[phase]}/${nn}-${slug}.mdx`,
    snippetDir,
    content,
  };
}

// --- frontmatter & validasi soal -------------------------------------------------------

export function parseFrontmatter(text: string): Record<string, unknown> {
  const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  if (!m) return {};
  const data: unknown = parse(m[1] as string);
  return typeof data === 'object' && data !== null ? (data as Record<string, unknown>) : {};
}

const LEETCODE_RE = /^https:\/\/leetcode\.com\/problems\/[a-z0-9-]+\/?(description\/?)?$/;
const HACKERRANK_RE =
  /^https:\/\/www\.hackerrank\.com\/(challenges|contests\/[^/]+\/challenges)\/[a-z0-9-]+(\/problem)?\/?$/;

export interface Problem {
  title?: unknown;
  platform?: unknown;
  url?: unknown;
  difficulty?: unknown;
  verified?: unknown;
}

export interface Issue {
  level: 'error' | 'warn';
  file: string;
  message: string;
}

export function normalizeUrl(url: string): string {
  return url
    .trim()
    .toLowerCase()
    .replace(/\/(description|problem)\/?$/, '')
    .replace(/\/$/, '');
}

export function validateLesson(
  file: string,
  fm: Record<string, unknown>,
  seen: Map<string, string> = new Map(),
): Issue[] {
  const issues: Issue[] = [];
  const err = (message: string) => issues.push({ level: 'error', file, message });
  const warn = (message: string) => issues.push({ level: 'warn', file, message });
  const problems = fm.problems;
  if (problems === undefined) return issues;
  if (!Array.isArray(problems)) {
    err('`problems` harus berupa daftar');
    return issues;
  }
  const local = new Set<string>();
  for (const [i, raw] of (problems as Problem[]).entries()) {
    const label = `problems[${i}]${typeof raw.title === 'string' ? ` "${raw.title}"` : ''}`;
    if (typeof raw.title !== 'string' || !raw.title) err(`${label}: title wajib`);
    if (!['easy', 'medium', 'hard'].includes(String(raw.difficulty))) {
      err(`${label}: difficulty harus easy|medium|hard`);
    }
    if (raw.platform !== 'leetcode' && raw.platform !== 'hackerrank') {
      err(`${label}: platform harus leetcode|hackerrank`);
      continue;
    }
    if (typeof raw.url !== 'string') {
      err(`${label}: url wajib`);
      continue;
    }
    const re = raw.platform === 'leetcode' ? LEETCODE_RE : HACKERRANK_RE;
    if (!re.test(raw.url)) err(`${label}: format URL ${raw.platform} tidak dikenali (${raw.url})`);
    const key = normalizeUrl(raw.url);
    if (local.has(key)) err(`${label}: duplikat di lesson yang sama`);
    local.add(key);
    const prev = seen.get(key);
    if (prev && prev !== file) warn(`${label}: soal yang sama sudah ada di ${prev}`);
    else seen.set(key, file);
    if (raw.verified !== true) warn(`${label}: verified bukan true (URL belum dicek)`);
  }
  const lesson = fm.lesson as { level?: string } | undefined;
  if (lesson) {
    if (problems.length < 4) warn(`hanya ${problems.length} soal (minimal 4 menurut DoD)`);
    if (
      (lesson.level === 'menengah' || lesson.level === 'lanjut') &&
      !(problems as Problem[]).some((p) => p.difficulty === 'hard')
    ) {
      warn('lesson menengah/lanjut sebaiknya punya minimal 1 soal Hard');
    }
  }
  return issues;
}
