import { describe, expect, it } from 'vitest';
import {
  normalizeUrl,
  parseFrontmatter,
  parseLessonId,
  scaffoldLesson,
  slugToSnake,
  slugToTitle,
  validateLesson,
} from './lessons';

const ok = (over: object = {}) => ({
  title: 'Two Sum',
  platform: 'leetcode',
  url: 'https://leetcode.com/problems/two-sum/',
  difficulty: 'easy',
  verified: true,
  ...over,
});

describe('lesson id & slug', () => {
  it('parse id valid', () => {
    expect(parseLessonId('f1-04')).toEqual({ id: 'f1-04', phase: 1, num: 4, nn: '04' });
  });
  it('tolak id salah', () => {
    for (const bad of ['f10-01', 'f1-4', 'x1-01', '', 'f1-001']) {
      expect(() => parseLessonId(bad)).toThrow();
    }
  });
  it('slug ke snake dan title', () => {
    expect(slugToSnake('sliding-window')).toBe('sliding_window');
    expect(slugToTitle('sliding-window')).toBe('Sliding Window');
  });
});

describe('scaffoldLesson', () => {
  it('menentukan path dari fase dan nomor', () => {
    const s = scaffoldLesson('f1-04', 'sliding-window');
    expect(s.mdxPath).toBe('src/content/docs/fase-1-linear/04-sliding-window.mdx');
    expect(s.snippetDir).toBe('snippets/f1/sliding_window');
    const fm = parseFrontmatter(s.content);
    expect(fm.title).toBe('Sliding Window');
    expect((fm.lesson as { id: string }).id).toBe('f1-04');
    expect((fm.sidebar as { order: number }).order).toBe(4);
  });
  it('slug tidak valid ditolak', () => {
    expect(() => scaffoldLesson('f1-04', 'Sliding Window')).toThrow();
    expect(() => scaffoldLesson('f1-04', '../x')).toThrow();
  });
  it('judul khusus dengan tanda kutip tetap valid YAML', () => {
    const fm = parseFrontmatter(scaffoldLesson('f0-01', 'big-o', 'Big-O: "Dasar"').content);
    expect(fm.title).toBe('Big-O: "Dasar"');
  });
});

describe('validateLesson', () => {
  it('soal valid → tanpa isu', () => {
    expect(validateLesson('a.mdx', { problems: [ok()] })).toEqual([]);
  });
  it('tanpa problems → tanpa isu', () => {
    expect(validateLesson('a.mdx', {})).toEqual([]);
  });
  it('URL salah format → error', () => {
    const r = validateLesson('a.mdx', { problems: [ok({ url: 'https://example.com/x' })] });
    expect(r.some((i) => i.level === 'error')).toBe(true);
  });
  it('duplikat dalam lesson → error', () => {
    const r = validateLesson('a.mdx', {
      problems: [ok(), ok({ url: 'https://leetcode.com/problems/two-sum' })],
    });
    expect(r.filter((i) => i.message.includes('duplikat'))).toHaveLength(1);
  });
  it('duplikat antar lesson → warn', () => {
    const seen = new Map<string, string>();
    validateLesson('a.mdx', { problems: [ok()] }, seen);
    const r = validateLesson('b.mdx', { problems: [ok()] }, seen);
    expect(r.some((i) => i.level === 'warn' && i.message.includes('a.mdx'))).toBe(true);
  });
  it('verified false → warn', () => {
    const r = validateLesson('a.mdx', { problems: [ok({ verified: false })] });
    expect(r).toHaveLength(1);
    expect(r[0]?.level).toBe('warn');
  });
  it('HackerRank diterima', () => {
    const r = validateLesson('a.mdx', {
      problems: [
        ok({
          platform: 'hackerrank',
          url: 'https://www.hackerrank.com/challenges/array-left-rotation/problem',
        }),
      ],
    });
    expect(r).toEqual([]);
  });
  it('difficulty/platform salah → error', () => {
    const r = validateLesson('a.mdx', {
      problems: [ok({ difficulty: 'sulit' }), ok({ platform: 'x' })],
    });
    expect(r.filter((i) => i.level === 'error').length).toBeGreaterThanOrEqual(2);
  });
  it('lesson menengah tanpa Hard dan <4 soal → warn', () => {
    const r = validateLesson('a.mdx', { lesson: { level: 'menengah' }, problems: [ok()] });
    expect(r.filter((i) => i.level === 'warn').length).toBe(2);
  });
  it('normalizeUrl', () => {
    expect(normalizeUrl('https://LeetCode.com/problems/a/description/')).toBe(
      'https://leetcode.com/problems/a',
    );
  });
});
