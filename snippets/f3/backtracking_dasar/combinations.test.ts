import { describe, expect, it } from 'vitest';
import { combinations } from './combinations';

const binom = (n: number, k: number): number => {
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return Math.round(r);
};

// Brute force: bitmask pada 1..n, ambil yang berukuran k, urut leksikografis.
function brute(n: number, k: number): number[][] {
  const out: number[][] = [];
  for (let mask = 0; mask < 1 << n; mask++) {
    const pick: number[] = [];
    for (let i = 0; i < n; i++) if ((mask >> i) & 1) pick.push(i + 1);
    if (pick.length === k) out.push(pick);
  }
  return out.sort((a, b) => {
    for (let i = 0; i < k; i++) if (a[i] !== b[i]) return a[i]! - b[i]!;
    return 0;
  });
}

describe('combinations', () => {
  it('contoh', () => {
    expect(combinations(4, 2)).toEqual([
      [1, 2],
      [1, 3],
      [1, 4],
      [2, 3],
      [2, 4],
      [3, 4],
    ]);
    expect(combinations(1, 1)).toEqual([[1]]);
  });
  it('edge case', () => {
    expect(combinations(3, 0)).toEqual([[]]);
    expect(combinations(0, 0)).toEqual([[]]);
    expect(combinations(3, 3)).toEqual([[1, 2, 3]]);
    expect(combinations(3, 4)).toEqual([]);
    expect(combinations(0, 1)).toEqual([]);
  });
  it('jumlah sama dengan koefisien binomial', () => {
    for (let n = 0; n <= 10; n++)
      for (let k = 0; k <= n; k++) expect(combinations(n, k)).toHaveLength(binom(n, k));
  });
  it('semua n, k kecil vs brute force', () => {
    for (let n = 1; n <= 8; n++)
      for (let k = 0; k <= n; k++) expect(combinations(n, k)).toEqual(brute(n, k));
  });
});
