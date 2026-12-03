import { describe, expect, it } from 'vitest';
import { factorial } from './factorial';

describe('factorial', () => {
  it('contoh dan edge case', () => {
    expect(factorial(0)).toBe(1n);
    expect(factorial(1)).toBe(1n);
    expect(factorial(5)).toBe(120n);
    expect(factorial(20)).toBe(2432902008176640000n);
    expect(factorial(25)).toBe(15511210043330985984000000n);
    expect(factorial(-3)).toBe(1n);
  });
});
