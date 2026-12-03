import { describe, expect, it } from 'vitest';
import { add } from './add';

describe('add', () => {
  it('menjumlah dua angka', () => expect(add(2, 3)).toBe(5));
  it('nol dan negatif', () => {
    expect(add(0, 0)).toBe(0);
    expect(add(-4, 1)).toBe(-3);
  });
  it('nilai besar (aman sampai 2^53)', () => expect(add(2 ** 52, 2 ** 52)).toBe(2 ** 53));
});
