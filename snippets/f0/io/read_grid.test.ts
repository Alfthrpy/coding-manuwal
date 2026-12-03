import { describe, expect, it } from 'vitest';
import { readCharGrid, readGrid } from './read_grid';

describe('readGrid', () => {
  it('contoh dan edge case', () => {
    expect(readGrid('2 3\n1 2 3\n4 5 6\n')).toEqual([
      [1, 2, 3],
      [4, 5, 6],
    ]);
    expect(readGrid('1 1\n-7')).toEqual([[-7]]);
    expect(readGrid('0 0\n')).toEqual([]);
    expect(readGrid('3 1\r\n1\r\n2\r\n3\r\n')).toEqual([[1], [2], [3]]);
  });
});

describe('readCharGrid', () => {
  it('contoh dan edge case', () => {
    expect(readCharGrid(['#.#', '...'])).toEqual([
      ['#', '.', '#'],
      ['.', '.', '.'],
    ]);
    expect(readCharGrid(['ab\r', '', 'cd '])).toEqual([
      ['a', 'b'],
      ['c', 'd'],
    ]);
    expect(readCharGrid([])).toEqual([]);
  });
});
