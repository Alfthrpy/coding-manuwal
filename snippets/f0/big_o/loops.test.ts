import { describe, expect, it } from 'vitest';
import { countEqualPairs, countHalvings, sumList } from './loops';

describe('loops', () => {
  it('sumList', () => {
    expect(sumList([])).toBe(0);
    expect(sumList([5])).toBe(5);
    expect(sumList([1, -2, 3])).toBe(2);
    expect(sumList([2 ** 40, 2 ** 40])).toBe(2 ** 41);
  });
  it('countEqualPairs', () => {
    expect(countEqualPairs([])).toBe(0);
    expect(countEqualPairs([1])).toBe(0);
    expect(countEqualPairs([1, 2, 3])).toBe(0);
    expect(countEqualPairs([7, 7, 7])).toBe(3);
    expect(countEqualPairs([1, 1, 2, 2, 1])).toBe(4);
  });
  it('countHalvings sama dengan floor(log2 n)', () => {
    expect(countHalvings(1)).toBe(0);
    expect(countHalvings(2)).toBe(1);
    expect(countHalvings(1000)).toBe(9);
    for (let n = 1; n < 2000; n++) expect(countHalvings(n)).toBe(Math.floor(Math.log2(n)));
  });
});
