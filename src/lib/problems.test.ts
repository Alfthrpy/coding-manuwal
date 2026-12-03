import { describe, expect, it } from 'vitest';
import { countDone, isSafeUrl, openLabel, sortProblems, summaryText } from './problems';

const mk = (title: string, difficulty: 'easy' | 'medium' | 'hard') => ({
  title,
  platform: 'leetcode' as const,
  url: `https://leetcode.com/problems/${title}/`,
  difficulty,
});

describe('sortProblems', () => {
  it('urut Easy, Medium, Hard dan stabil', () => {
    const list = [mk('a', 'hard'), mk('b', 'medium'), mk('c', 'easy'), mk('d', 'medium')];
    expect(sortProblems(list).map((p) => p.title)).toEqual(['c', 'b', 'd', 'a']);
  });
  it('tidak mengubah input dan menerima kosong', () => {
    const list = [mk('a', 'hard'), mk('b', 'easy')];
    sortProblems(list);
    expect(list[0]?.title).toBe('a');
    expect(sortProblems([])).toEqual([]);
  });
});

describe('countDone', () => {
  it('hanya menghitung url yang ada di daftar', () => {
    const list = [mk('a', 'easy'), mk('b', 'easy')];
    const done = { [list[0]!.url]: '2026-01-01', 'https://lain.example/': '2026-01-01' };
    expect(countDone(list, done)).toBe(1);
    expect(countDone([], done)).toBe(0);
  });
});

describe('summaryText', () => {
  it('berbagai keadaan', () => {
    expect(summaryText(0, 0)).toBe('Belum ada latihan.');
    expect(summaryText(3, 6)).toBe('3 dari 6 dicentang.');
    expect(summaryText(0, 6)).toBe('0 dari 6 dicentang.');
    expect(summaryText(6, 6)).toBe('Semua 6 latihan dicentang.');
  });
});

describe('openLabel dan isSafeUrl', () => {
  it('label menyebut judul, platform, tab baru', () => {
    expect(openLabel({ title: '3Sum', platform: 'leetcode' })).toBe(
      'Buka soal 3Sum di LeetCode, tab baru',
    );
  });
  it('menolak skema berbahaya', () => {
    expect(isSafeUrl('https://leetcode.com/problems/3sum/')).toBe(true);
    expect(isSafeUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeUrl('bukan url')).toBe(false);
  });
});
