import { describe, expect, it } from 'vitest';
import { compressFrames, largestFrames } from './comparator';

const last = <T>(a: T[]): T => a[a.length - 1]!;

function ref(nums: number[]): string {
  const s = nums.map(String).sort((a, b) => (b + a).localeCompare(a + b));
  const r = s.join('');
  return /^0+$/.test(r) ? '0' : r;
}

describe('largestFrames', () => {
  it('contoh klasik [3,30,34,5,9] -> 9534330', () => {
    expect(last(largestFrames([3, 30, 34, 5, 9])).vars?.hasil).toBe('9534330');
  });
  it('[10,2] -> 210 dan [0,0] -> 0', () => {
    expect(last(largestFrames([10, 2])).vars?.hasil).toBe('210');
    expect(last(largestFrames([0, 0])).vars?.hasil).toBe('0');
  });
  it('acak vs referensi sort', () => {
    let seed = 31;
    const r = (m: number) => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) % m;
    for (let t = 0; t < 300; t++) {
      const nums = Array.from({ length: r(7) + 1 }, () => r(120));
      expect(last(largestFrames(nums)).vars?.hasil).toBe(ref(nums));
    }
  });
});

describe('compressFrames', () => {
  it('peringkat benar, duplikat sama, urutan relatif dipertahankan', () => {
    const f = last(compressFrames([100, 5, 100, 42, 5]));
    expect(f.state.a.cells.map((c) => c.v)).toEqual([2, 0, 2, 1, 0]);
  });
  it('kosong aman', () => {
    expect(compressFrames([]).length).toBeGreaterThan(0);
  });
});
