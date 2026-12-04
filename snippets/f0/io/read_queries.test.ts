import { describe, expect, it } from 'vitest';
import { readQueries } from './read_queries';

describe('readQueries', () => {
  it('contoh dan edge case', () => {
    expect(readQueries('2\n1 5 6\n2 -1 0\n')).toEqual([
      [1, 5, 6],
      [2, -1, 0],
    ]);
    expect(readQueries('0\n')).toEqual([]);
    expect(readQueries('1\r\n3 1000000000000 7')).toEqual([[3, 1e12, 7]]);
  });
});
