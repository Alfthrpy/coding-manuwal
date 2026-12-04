import { describe, expect, it } from 'vitest';
import { slidingMaxFrames } from './dequeWindow';

const last = <T>(a: T[]): T => a[a.length - 1]!;

describe('slidingMaxFrames', () => {
  it('contoh LeetCode: [1,3,-1,-3,5,3,6,7], k=3 -> [3,3,5,5,6,7]', () => {
    expect(last(slidingMaxFrames([1, 3, -1, -3, 5, 3, 6, 7], 3)).state.out).toEqual([
      3, 3, 5, 5, 6, 7,
    ]);
  });
  it('acak vs brute force', () => {
    let seed = 17;
    const r = (m: number) => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) % m;
    for (let t = 0; t < 200; t++) {
      const n = r(10) + 1;
      const a = Array.from({ length: n }, () => r(7) - 2);
      const k = r(n) + 1;
      const want: number[] = [];
      for (let i = 0; i + k <= n; i++) want.push(Math.max(...a.slice(i, i + k)));
      expect(last(slidingMaxFrames(a, k)).state.out).toEqual(want);
    }
  });
  it('k = 1 dan k = n', () => {
    expect(last(slidingMaxFrames([4, 2, 9], 1)).state.out).toEqual([4, 2, 9]);
    expect(last(slidingMaxFrames([4, 2, 9], 3)).state.out).toEqual([9]);
  });
  it('deque selalu menurun di tiap frame', () => {
    for (const fr of slidingMaxFrames([5, 1, 4, 4, 2, 8, 3, 3], 3)) {
      const v = fr.state.dq.cells.map((c) => Number(c.v));
      for (let i = 1; i < v.length; i++) expect(v[i]!).toBeLessThan(v[i - 1]!);
    }
  });
});
