import { describe, expect, it } from 'vitest';
import { matrixFrames, rotateFrames, spiralFrames } from './arrayMatrix';

const last = <T>(a: T[]): T => a[a.length - 1]!;

describe('rotateFrames', () => {
  it('cocok dengan rotasi langsung untuk banyak n dan k (termasuk k > n dan negatif)', () => {
    for (let n = 0; n <= 8; n++) {
      for (const k of [0, 1, 2, 3, 7, 8, 13, -1]) {
        const a = Array.from({ length: n }, (_, i) => i + 1);
        const f = rotateFrames(a, k);
        const got = last(f).state.cells.map((c) => c.v);
        const kk = n === 0 ? 0 : ((k % n) + n) % n;
        const want = n === 0 ? [] : [...a.slice(n - kk), ...a.slice(0, n - kk)];
        expect(got).toEqual(want);
      }
    }
  });
});

describe('matrixFrames', () => {
  it('hasil akhir = rotasi 90 derajat searah jarum jam', () => {
    for (let n = 1; n <= 5; n++) {
      const m = Array.from({ length: n }, (_, r) =>
        Array.from({ length: n }, (_, c) => r * n + c + 1),
      );
      const want = m.map((_, r) => m.map((_, c) => m[n - 1 - c]![r]!));
      const got = last(matrixFrames(n)).state.cells.map((row) => row.map((c) => c.v));
      expect(got).toEqual(want);
    }
  });
});

describe('spiralFrames', () => {
  it('urutan kunjungan benar dan tiap sel tepat sekali untuk berbagai ukuran', () => {
    const ref = (R: number, C: number) => {
      const m = Array.from({ length: R }, (_, r) =>
        Array.from({ length: C }, (_, c) => r * C + c + 1),
      );
      const out: number[] = [];
      let t = 0,
        b = R - 1,
        l = 0,
        r = C - 1;
      while (t <= b && l <= r) {
        for (let c = l; c <= r; c++) out.push(m[t]![c]!);
        t++;
        for (let i = t; i <= b; i++) out.push(m[i]![r]!);
        r--;
        if (t <= b) {
          for (let c = r; c >= l; c--) out.push(m[b]![c]!);
          b--;
        }
        if (l <= r) {
          for (let i = b; i >= t; i--) out.push(m[i]![l]!);
          l++;
        }
      }
      return out;
    };
    for (const [R, C] of [
      [1, 1],
      [1, 4],
      [4, 1],
      [3, 3],
      [3, 4],
      [4, 3],
      [5, 5],
    ] as const) {
      const f = spiralFrames(R, C);
      expect(last(f).state.order).toEqual(ref(R, C));
      expect(new Set(last(f).state.order).size).toBe(R * C);
    }
  });
});
