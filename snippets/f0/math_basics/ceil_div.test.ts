import { describe, expect, it } from 'vitest';
import { ceilDiv, floorDiv } from './ceil_div';

describe('floorDiv / ceilDiv', () => {
  it('contoh', () => {
    expect(ceilDiv(7, 2)).toBe(4);
    expect(ceilDiv(6, 2)).toBe(3);
    expect(ceilDiv(-7, 2)).toBe(-3);
    expect(ceilDiv(7, -2)).toBe(-3);
    expect(ceilDiv(-7, -2)).toBe(4);
    expect(floorDiv(-7, 2)).toBe(-4);
    expect(Math.trunc(-7 / 2)).toBe(-3); // trunc beda dari floor
  });
  it('edge case', () => {
    expect(ceilDiv(0, 5)).toBe(0);
    expect(floorDiv(0, -5)).toBe(0);
    expect(ceilDiv(1, 1e15)).toBe(1);
    expect(() => floorDiv(1, 0)).toThrow(RangeError);
  });
  it('sama dengan Math.floor/ceil untuk angka kecil', () => {
    for (let a = -30; a <= 30; a++) {
      for (let b = -7; b <= 7; b++) {
        if (b === 0) continue;
        expect(floorDiv(a, b)).toBe(Math.floor(a / b) + 0);
        expect(ceilDiv(a, b)).toBe(Math.ceil(a / b) + 0);
      }
    }
  });
});
