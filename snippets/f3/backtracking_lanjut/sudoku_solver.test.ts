import { describe, expect, it } from 'vitest';
import { sudokuSolver } from './sudoku_solver';

const PUZZLE = [
  '53..7....',
  '6..195...',
  '.98....6.',
  '8...6...3',
  '4..8.3..1',
  '7...2...6',
  '.6....28.',
  '...419..5',
  '....8..79',
];

const parse = (rows: string[]): string[][] => rows.map((r) => r.split(''));

function isValidSolution(board: string[][]): boolean {
  const full = '123456789';
  const ok = (cells: string[]): boolean => [...cells].sort().join('') === full;
  for (let i = 0; i < 9; i++) {
    if (!ok(board[i]!)) return false;
    if (!ok(board.map((row) => row[i]!))) return false;
    const br = Math.floor(i / 3) * 3;
    const bc = (i % 3) * 3;
    const box: string[] = [];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) box.push(board[br + r]![bc + c]!);
    if (!ok(box)) return false;
  }
  return true;
}

describe('sudokuSolver', () => {
  it('contoh LeetCode', () => {
    const board = parse(PUZZLE);
    expect(sudokuSolver(board)).toBe(true);
    expect(isValidSolution(board)).toBe(true);
    for (let r = 0; r < 9; r++)
      for (let c = 0; c < 9; c++)
        if (PUZZLE[r]![c] !== '.') expect(board[r]![c]).toBe(PUZZLE[r]![c]);
    expect(board[0]!.join('')).toBe('534678912');
  });
  it('papan yang sudah selesai', () => {
    const board = parse(PUZZLE);
    sudokuSolver(board);
    const again = board.map((row) => [...row]);
    expect(sudokuSolver(again)).toBe(true);
    expect(again).toEqual(board);
  });
  it('papan kosong mendapat solusi valid', () => {
    const board = parse(Array<string>(9).fill('.........'));
    expect(sudokuSolver(board)).toBe(true);
    expect(isValidSolution(board)).toBe(true);
  });
  it('papan awal tidak valid', () => {
    const rows = [...PUZZLE];
    rows[0] = '53..7...5';
    expect(sudokuSolver(parse(rows))).toBe(false);
  });
  it('papan tanpa solusi dikembalikan seperti semula', () => {
    const rows = Array<string>(9).fill('.........');
    rows[0] = '12345678.';
    rows[1] = '........9';
    const board = parse(rows);
    const before = board.map((row) => [...row]);
    expect(sudokuSolver(board)).toBe(false);
    expect(board).toEqual(before);
  });
});
