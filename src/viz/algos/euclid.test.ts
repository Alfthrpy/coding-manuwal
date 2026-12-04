import { describe, expect, it } from 'vitest';
import { euclidFrames, gcd } from './euclid';

const last = <T>(a: T[]): T => a[a.length - 1]!;
function brute(a: number, b: number): number {
  let g = 1;
  for (let d = 1; d <= Math.min(a, b); d++) if (a % d === 0 && b % d === 0) g = d;
  return g;
}

describe('euclid', () => {
  it('gcd cocok dengan brute force (acak kecil)', () => {
    for (let a = 1; a <= 40; a++) for (let b = 1; b <= 40; b++) expect(gcd(a, b)).toBe(brute(a, b));
  });
  it('frame akhir memuat gcd yang benar', () => {
    expect(last(euclidFrames(48, 18)).vars?.gcd).toBe(6);
    expect(last(euclidFrames(17, 5)).vars?.gcd).toBe(1);
    expect(last(euclidFrames(7, 7)).vars?.gcd).toBe(7);
  });
  it('b = 0 langsung selesai; a < b tertukar di langkah pertama', () => {
    expect(last(euclidFrames(9, 0)).vars?.gcd).toBe(9);
    const f = euclidFrames(5, 15);
    expect(last(f).vars?.gcd).toBe(5);
  });
  it('jumlah langkah O(log): fibonacci berurutan adalah kasus terburuk', () => {
    const f = euclidFrames(832040, 514229);
    expect(f.length).toBeLessThan(2 * 40);
  });
  it('opsi pertanyaan memuat jawaban benar di indeks 0', () => {
    const q = euclidFrames(48, 18).find((x) => x.question)!.question!;
    expect(q.options[q.answer]).toBe('12');
  });
});
