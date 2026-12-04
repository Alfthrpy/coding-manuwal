import { describe, expect, it } from 'vitest';
import { floydFrames, reverseFrames } from './linkedList';

const last = <T>(a: T[]): T => a[a.length - 1]!;

describe('reverseFrames', () => {
  it('semua panah terbalik dan head baru = elemen terakhir', () => {
    for (let n = 1; n <= 8; n++) {
      const vals = Array.from({ length: n }, (_, i) => i + 1);
      const fin = last(reverseFrames(vals)).state;
      expect(fin.next).toEqual(vals.map((_, i) => (i === 0 ? null : i - 1)));
      expect(last(reverseFrames(vals)).vars?.head).toBe(n);
    }
  });
  it('list kosong aman', () => {
    expect(reverseFrames([]).length).toBe(1);
  });
});

describe('floydFrames', () => {
  it('menemukan awal siklus untuk semua kombinasi n dan titik masuk', () => {
    for (let n = 1; n <= 8; n++) {
      for (let c = 0; c < n; c++) {
        const vals = Array.from({ length: n }, (_, i) => (i + 1) * 10);
        expect(last(floydFrames(vals, c)).vars?.['awal siklus']).toBe(vals[c]);
      }
    }
  });
  it('tanpa siklus: dilaporkan tidak ada', () => {
    for (let n = 1; n <= 8; n++) {
      const f = floydFrames(
        Array.from({ length: n }, (_, i) => i + 1),
        -1,
      );
      expect(last(f).vars?.siklus).toBe(false);
    }
  });
});
