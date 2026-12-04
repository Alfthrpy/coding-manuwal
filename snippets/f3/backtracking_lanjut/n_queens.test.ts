import { describe, expect, it } from 'vitest';
import { nQueens } from './n_queens';

const KNOWN_COUNTS: Record<number, number> = { 1: 1, 2: 0, 3: 0, 4: 2, 5: 10, 6: 4, 7: 40, 8: 92 };

// Brute force: semua permutasi kolom, cek diagonal.
function bruteCount(n: number): number {
  let count = 0;
  const used: boolean[] = new Array<boolean>(n).fill(false);
  const perm: number[] = [];
  const go = (): void => {
    if (perm.length === n) {
      const d1 = new Set(perm.map((c, r) => r + c));
      const d2 = new Set(perm.map((c, r) => r - c));
      if (d1.size === n && d2.size === n) count++;
      return;
    }
    for (let c = 0; c < n; c++) {
      if (used[c]) continue;
      used[c] = true;
      perm.push(c);
      go();
      perm.pop();
      used[c] = false;
    }
  };
  go();
  return count;
}

describe('nQueens', () => {
  it('contoh', () => {
    expect(
      nQueens(4)
        .map((b) => b.join('/'))
        .sort(),
    ).toEqual(['.Q../...Q/Q.../..Q.', '..Q./Q.../...Q/.Q..'].sort());
    expect(nQueens(1)).toEqual([['Q']]);
  });
  it('edge case', () => {
    expect(nQueens(2)).toEqual([]);
    expect(nQueens(3)).toEqual([]);
    expect(nQueens(0)).toEqual([[]]);
  });
  it('jumlah solusi sesuai nilai yang dikenal', () => {
    for (const [n, count] of Object.entries(KNOWN_COUNTS))
      expect(nQueens(Number(n))).toHaveLength(count);
  });
  it('papan valid dan unik', () => {
    for (let n = 1; n <= 7; n++) {
      const boards = nQueens(n);
      expect(new Set(boards.map((b) => b.join('/'))).size).toBe(boards.length);
      for (const b of boards) {
        const cs = b.map((row) => row.indexOf('Q'));
        expect(b.every((row) => row.length === n && row.split('Q').length === 2)).toBe(true);
        expect(new Set(cs).size).toBe(n);
        expect(new Set(cs.map((c, r) => r + c)).size).toBe(n);
        expect(new Set(cs.map((c, r) => r - c)).size).toBe(n);
      }
    }
  });
  it('jumlah vs brute force', () => {
    for (let n = 1; n <= 7; n++) expect(nQueens(n)).toHaveLength(bruteCount(n));
  });
});
