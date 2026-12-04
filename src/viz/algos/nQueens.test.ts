import { describe, expect, it } from 'vitest';
import { queensFrames } from './nQueens';

const last = <T>(a: T[]): T => a[a.length - 1]!;

describe('queensFrames', () => {
  it('n = 4: solusi pertama (1,3,0,2) dan papan akhir valid', () => {
    const f = last(queensFrames(4));
    const pos = f.state.cells.map((row) => row.findIndex((c) => c.v === '♛'));
    expect(pos).toEqual([1, 3, 0, 2]);
  });
  it('n = 4..6: jumlah ratu = n, tidak saling menyerang, percobaan < n^n', () => {
    for (const n of [4, 5, 6]) {
      const f = last(queensFrames(n));
      const pos = f.state.cells.map((row) => row.findIndex((c) => c.v === '♛'));
      expect(pos.every((c) => c >= 0)).toBe(true);
      for (let i = 0; i < n; i++)
        for (let j = i + 1; j < n; j++) {
          expect(pos[i]).not.toBe(pos[j]);
          expect(Math.abs(pos[i]! - pos[j]!)).not.toBe(j - i);
        }
      expect(Number(f.vars?.percobaan)).toBeLessThan(n ** n);
    }
  });
  it('n = 4: ada langkah backtrack (status buang)', () => {
    expect(
      queensFrames(4).some((x) => x.state.cells.some((r) => r.some((c) => c.status === 'buang'))),
    ).toBe(true);
  });
  it('n = 2 dan 3 tidak punya solusi (aman, tanpa melempar)', () => {
    for (const n of [2, 3]) expect(last(queensFrames(n)).message).toContain('Tidak ada solusi');
  });
});
