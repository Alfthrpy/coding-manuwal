import { describe, expect, it } from 'vitest';
import { dutchFlag } from './dutch_flag';

function run(nums: number[]): number[] {
  const arr = [...nums];
  dutchFlag(arr);
  return arr;
}

describe('dutchFlag', () => {
  it('contoh', () => {
    expect(run([2, 0, 2, 1, 1, 0])).toEqual([0, 0, 1, 1, 2, 2]);
    expect(run([2, 0, 1])).toEqual([0, 1, 2]);
  });
  it('edge case', () => {
    expect(run([])).toEqual([]);
    expect(run([1])).toEqual([1]);
    expect(run([2, 2, 2])).toEqual([2, 2, 2]);
    expect(run([2, 1, 0])).toEqual([0, 1, 2]);
    expect(run([0, 1, 2])).toEqual([0, 1, 2]);
  });
  it('semua kombinasi sampai panjang 7', () => {
    for (let len = 0; len <= 7; len++) {
      for (let code = 0; code < 3 ** len; code++) {
        const nums: number[] = [];
        let c = code;
        for (let i = 0; i < len; i++) {
          nums.push(c % 3);
          c = Math.floor(c / 3);
        }
        expect(run(nums)).toEqual([...nums].sort((a, b) => a - b));
      }
    }
  });
});
