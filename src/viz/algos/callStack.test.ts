import { describe, expect, it } from 'vitest';
import { callStackFrames, factorialNumber, fibCallCount } from './callStack';

describe('callStackFrames', () => {
  for (const n of [1, 2, 3, 5, 8]) {
    it(`jumlah frame, kedalaman, dan hasil untuk n = ${n}`, () => {
      const f = callStackFrames(n);
      expect(f.length).toBe(n <= 1 ? 1 : 2 * n + 1);
      const depth = Math.max(...f.map((x) => x.state.items.length));
      expect(depth).toBe(n);
      expect(f[f.length - 1]!.message).toContain(String(factorialNumber(n)));
      if (n > 1) expect(f[f.length - 1]!.state.items).toHaveLength(0);
      for (const x of f) {
        expect(x.message.length).toBeGreaterThan(10);
        expect(x.line).toBeGreaterThanOrEqual(1);
        expect(x.line).toBeLessThanOrEqual(4);
      }
    });
  }
  it('stack bertambah satu per langkah turun, lalu berkurang saat naik', () => {
    const f = callStackFrames(4);
    const sizes = f.map((x) => x.state.items.length);
    expect(sizes).toEqual([1, 2, 3, 4, 4, 3, 2, 1, 0]);
  });
  it('id item unik dalam satu frame dan puncak adalah item terakhir', () => {
    for (const fr of callStackFrames(6)) {
      const ids = fr.state.items.map((i) => i.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
    const f = callStackFrames(3);
    expect(f[0]!.state.items.at(-1)!.v).toBe('fact(3)');
    expect(f[2]!.state.items.at(-1)!.v).toBe('fact(1)');
  });
  it('tepat satu frame berisi pertanyaan, jawabannya valid', () => {
    const qs = callStackFrames(5).filter((x) => x.question);
    expect(qs).toHaveLength(1);
    expect(qs[0]!.question!.answer).toBeLessThan(qs[0]!.question!.options.length);
  });
  it('n = 0 ditangani sebagai base case', () => {
    const f = callStackFrames(0);
    expect(f).toHaveLength(1);
    expect(f[0]!.message).toContain('base case');
  });
});

describe('factorialNumber', () => {
  it('nilai', () => {
    expect([0, 1, 2, 3, 4, 5, 10].map(factorialNumber)).toEqual([1, 1, 2, 6, 24, 120, 3628800]);
  });
});

describe('fibCallCount', () => {
  it('tanpa memo = 2 * fib(n + 1) - 1', () => {
    const fib = (n: number): number => (n < 2 ? n : fib(n - 1) + fib(n - 2));
    for (let n = 0; n <= 20; n++) expect(fibCallCount(n, false)).toBe(2 * fib(n + 1) - 1);
    expect(fibCallCount(5, false)).toBe(15);
  });
  it('dengan memo linear: 2n - 1 untuk n >= 1', () => {
    expect(fibCallCount(0, true)).toBe(1);
    expect(fibCallCount(1, true)).toBe(1);
    for (let n = 2; n <= 40; n++) expect(fibCallCount(n, true)).toBe(2 * n - 1);
    expect(fibCallCount(5, true)).toBe(9);
  });
});
