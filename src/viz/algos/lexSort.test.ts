import { describe, expect, it } from 'vitest';
import { before, lexFrames } from './lexSort';

const last = <T>(a: T[]): T => a[a.length - 1]!;
const vals = (f: ReturnType<typeof lexFrames>[number]) => f.state.bars.map((b) => b.v);

describe('lexFrames', () => {
  it('default: [10, 9, 2, 1, 100] menjadi [1, 10, 100, 2, 9] dan ditandai tidak urut angka', () => {
    const f = lexFrames([10, 9, 2, 1, 100], 'default');
    expect(vals(last(f))).toEqual([1, 10, 100, 2, 9]);
    expect(last(f).vars?.['urut menurut angka']).toBe(false);
  });
  it('numeric: urut benar', () => {
    const f = lexFrames([10, 9, 2, 1, 100], 'numeric');
    expect(vals(last(f))).toEqual([1, 2, 9, 10, 100]);
    expect(last(f).vars?.['urut menurut angka']).toBe(true);
  });
  it('before() dan sort bawaan JS sepakat untuk mode default', () => {
    const arr = [30, 4, 21, 100, 9, 5, 45];
    const got = vals(last(lexFrames(arr, 'default')));
    expect(got).toEqual([...arr].sort());
  });
  it('before: "9" vs "10" sebagai teks', () => {
    expect(before(10, 9, 'default')).toBe(true);
    expect(before(10, 9, 'numeric')).toBe(false);
  });
  it('kosong dan satu elemen aman', () => {
    expect(last(lexFrames([], 'default')).vars?.['urut menurut angka']).toBe(true);
    expect(lexFrames([7], 'numeric')).toHaveLength(2);
  });
});
