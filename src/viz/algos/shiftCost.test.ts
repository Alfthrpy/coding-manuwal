import { describe, expect, it } from 'vitest';
import { shiftFrames, SHIFT_POPS } from './shiftCost';

const last = <T>(a: T[]): T => a[a.length - 1]!;

describe('shiftFrames', () => {
  it('pop(0) menggeser (n-1)+(n-2)+(n-3) elemen untuk 3 pop', () => {
    const n = 8;
    expect(last(shiftFrames(n, 'pop0')).vars?.['elemen dipindah']).toBe(7 + 6 + 5);
  });
  it('pop() dan popleft() tidak memindahkan elemen apa pun', () => {
    expect(last(shiftFrames(8, 'popEnd')).vars?.['elemen dipindah']).toBe(0);
    expect(last(shiftFrames(8, 'deque')).vars?.['elemen dipindah']).toBe(0);
  });
  it('n kecil aman dan tiap frame punya pesan', () => {
    for (const n of [1, 2, 3, 12]) {
      for (const m of ['pop0', 'popEnd', 'deque'] as const) {
        const f = shiftFrames(n, m);
        expect(f.length).toBeGreaterThan(1);
        for (const x of f) expect(x.message.length).toBeGreaterThan(5);
      }
    }
  });
  it('jumlah frame pop0 tumbuh sekitar SHIFT_POPS*n', () => {
    expect(shiftFrames(10, 'pop0').length).toBeGreaterThan(SHIFT_POPS * 8);
  });
});
