import { describe, expect, it } from 'vitest';
import { solve } from './fast_io';

describe('fast_io solve', () => {
  it('contoh', () => {
    expect(solve('3\n1 2 3\n')).toBe('6');
  });
  it('edge case', () => {
    expect(solve('0\n')).toBe('0');
    expect(solve('1\n-5')).toBe('-5');
    expect(solve('3\r\n\n 4\n\n5   6\n')).toBe('15');
    expect(solve('2\n1000000000000 1000000000000')).toBe('2000000000000');
  });
  it('input besar', () => {
    const n = 200_000;
    const nums = Array.from({ length: n }, (_, i) => i + 1);
    expect(solve(`${n}\n${nums.join(' ')}\n`)).toBe(String((n * (n + 1)) / 2));
  });
});
