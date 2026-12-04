import { describe, expect, it } from 'vitest';
import { sortNumbers, sortNumbersFast } from './sort_numbers';

describe('sortNumbers', () => {
  it('bawaan sort() salah untuk angka', () => {
    expect([10, 2, 1].sort()).toEqual([1, 10, 2]);
    expect(sortNumbers([10, 2, 1])).toEqual([1, 2, 10]);
  });
  it('edge case', () => {
    expect(sortNumbers([])).toEqual([]);
    expect(sortNumbers([5])).toEqual([5]);
    expect(sortNumbers([3, 3, 1, 3])).toEqual([1, 3, 3, 3]);
    expect(sortNumbers([-1, -10, 0, 5])).toEqual([-10, -1, 0, 5]);
    expect(sortNumbers([2 ** 40, -(2 ** 40), 0])).toEqual([-(2 ** 40), 0, 2 ** 40]);
    expect(sortNumbers([Infinity, -Infinity, 0])).toEqual([-Infinity, 0, Infinity]);
  });
  it('tidak mengubah input', () => {
    const a = [3, 1, 2];
    sortNumbers(a);
    expect(a).toEqual([3, 1, 2]);
  });
  it('versi cepat sama hasilnya', () => {
    const a = [10, -2, 7, 7, 0.5, -100, 2 ** 45];
    expect(sortNumbersFast(a)).toEqual(sortNumbers(a));
    expect(sortNumbersFast([])).toEqual([]);
  });
});
