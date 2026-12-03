import { describe, expect, it } from 'vitest';
import { removeInPlace } from './remove_in_place';

function run(nums: number[], val: number): [number, number[]] {
  const arr = [...nums];
  const k = removeInPlace(arr, val);
  return [k, arr.slice(0, k)];
}

describe('removeInPlace', () => {
  it('contoh', () => {
    expect(run([3, 2, 2, 3], 3)).toEqual([2, [2, 2]]);
    expect(run([0, 1, 2, 2, 3, 0, 4, 2], 2)).toEqual([5, [0, 1, 3, 0, 4]]);
  });
  it('edge case', () => {
    expect(run([], 1)).toEqual([0, []]);
    expect(run([1], 1)).toEqual([0, []]);
    expect(run([1], 2)).toEqual([1, [1]]);
    expect(run([4, 4, 4], 4)).toEqual([0, []]);
    expect(run([-1, -1, 5], -1)).toEqual([1, [5]]);
    expect(run([2 ** 50, 1], 1)).toEqual([1, [2 ** 50]]);
  });
});
