import { describe, expect, it } from 'vitest';
import { wordSearch } from './word_search';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const BOARD = ['ABCE', 'SFCS', 'ADEE'];
const make = (rows: string[]): string[][] => rows.map((r) => r.split(''));

// Pembanding: DFS dengan himpunan visited (implementasi berbeda dari snippet).
function brute(board: string[][], word: string): boolean {
  const rows = board.length;
  const cols = board[0]!.length;
  const go = (r: number, c: number, k: number, seen: Set<number>): boolean => {
    if (r < 0 || r >= rows || c < 0 || c >= cols || seen.has(r * cols + c)) return false;
    if (board[r]![c] !== word[k]) return false;
    if (k === word.length - 1) return true;
    const next = new Set(seen).add(r * cols + c);
    return (
      go(r + 1, c, k + 1, next) ||
      go(r - 1, c, k + 1, next) ||
      go(r, c + 1, k + 1, next) ||
      go(r, c - 1, k + 1, next)
    );
  };
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) if (go(r, c, 0, new Set())) return true;
  return false;
}

describe('wordSearch', () => {
  it('contoh', () => {
    expect(wordSearch(make(BOARD), 'ABCCED')).toBe(true);
    expect(wordSearch(make(BOARD), 'SEE')).toBe(true);
    expect(wordSearch(make(BOARD), 'ABCB')).toBe(false);
  });
  it('edge case', () => {
    expect(wordSearch([['a']], 'a')).toBe(true);
    expect(wordSearch([['a']], 'b')).toBe(false);
    expect(wordSearch([['a']], 'aa')).toBe(false);
    expect(wordSearch([['a']], '')).toBe(true);
    expect(wordSearch([], 'a')).toBe(false);
    expect(wordSearch([['a', 'a']], 'aaa')).toBe(false);
  });
  it('papan dikembalikan setelah pencarian', () => {
    const board = make(BOARD);
    wordSearch(board, 'ABCCED');
    wordSearch(board, 'ABCB');
    expect(board).toEqual(make(BOARD));
  });
  it('acak vs brute force', () => {
    const rnd = lcg(81);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    const letter = () => (rnd() < 0.5 ? 'a' : 'b');
    for (let t = 0; t < 500; t++) {
      const board = Array.from({ length: int(1, 3) }, () =>
        Array.from({ length: int(1, 3) }, letter),
      );
      const word = Array.from({ length: int(1, 6) }, letter).join('');
      const original = board.map((row) => [...row]);
      expect(wordSearch(board, word)).toBe(brute(original, word));
      expect(board).toEqual(original);
    }
  });
});
