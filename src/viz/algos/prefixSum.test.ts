import { describe, expect, it } from 'vitest';
import { prefix1dFrames, prefix2dFrames, subkFrames } from './prefixSum';

const last = <T>(a: T[]): T => a[a.length - 1]!;
let seed = 5;
const rnd = (m: number) => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) % m;

describe('prefix1dFrames', () => {
  it('[3,1,4,1,5,9,2,6] sum(2..5) = 19 dan P terisi benar', () => {
    const f = prefix1dFrames([3, 1, 4, 1, 5, 9, 2, 6], 2, 5);
    expect(last(f).vars?.hasil).toBe(19);
    expect(last(f).state.p.cells.map((c) => c.v)).toEqual([0, 3, 4, 8, 9, 14, 23, 25, 31]);
  });
  it('acak vs brute force', () => {
    for (let t = 0; t < 200; t++) {
      const n = rnd(8) + 1;
      const a = Array.from({ length: n }, () => rnd(11) - 5);
      const l = rnd(n);
      const r = l + rnd(n - l);
      const want = a.slice(l, r + 1).reduce((x, y) => x + y, 0);
      expect(last(prefix1dFrames(a, l, r)).vars?.hasil).toBe(want);
    }
  });
  it('kosong atau query tidak valid tidak melempar', () => {
    expect(prefix1dFrames([], 0, 0).length).toBeGreaterThan(0);
    expect(prefix1dFrames([1, 2], 5, 9).length).toBeGreaterThan(0);
  });
});

describe('prefix2dFrames', () => {
  it('acak vs brute force', () => {
    for (let t = 0; t < 150; t++) {
      const R = rnd(4) + 1,
        C = rnd(4) + 1;
      const m = Array.from({ length: R }, () => Array.from({ length: C }, () => rnd(9) - 3));
      const r1 = rnd(R),
        r2 = r1 + rnd(R - r1),
        c1 = rnd(C),
        c2 = c1 + rnd(C - c1);
      let want = 0;
      for (let i = r1; i <= r2; i++) for (let j = c1; j <= c2; j++) want += m[i]![j]!;
      expect(last(prefix2dFrames(m, [r1, c1, r2, c2])).vars?.hasil).toBe(want);
    }
  });
});

describe('subkFrames', () => {
  it('acak vs brute force (angka negatif termasuk)', () => {
    for (let t = 0; t < 200; t++) {
      const n = rnd(8) + 1;
      const a = Array.from({ length: n }, () => rnd(9) - 4);
      const k = rnd(7) - 2;
      let want = 0;
      for (let i = 0; i < n; i++) {
        let s = 0;
        for (let j = i; j < n; j++) {
          s += a[j]!;
          if (s === k) want++;
        }
      }
      expect(last(subkFrames(a, k)).vars?.ans).toBe(want);
    }
  });
  it('kosong -> 0', () => {
    expect(last(subkFrames([], 0)).vars?.ans).toBe(0);
  });
});
