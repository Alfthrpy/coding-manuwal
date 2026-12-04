import { describe, expect, it } from 'vitest';
import { MinStack } from './min_stack';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('MinStack', () => {
  it('contoh', () => {
    const s = new MinStack();
    s.push(-2);
    s.push(0);
    s.push(-3);
    expect(s.getMin()).toBe(-3);
    expect(s.pop()).toBe(-3);
    expect(s.top()).toBe(0);
    expect(s.getMin()).toBe(-2);
  });
  it('edge case', () => {
    const s = new MinStack();
    expect(() => s.pop()).toThrow();
    expect(() => s.top()).toThrow();
    expect(() => s.getMin()).toThrow();
    s.push(5);
    s.push(5);
    s.pop();
    expect(s.getMin()).toBe(5);
    expect(s.size).toBe(1);
  });
  it('acak vs model', () => {
    const rnd = lcg(62);
    for (let t = 0; t < 300; t++) {
      const s = new MinStack();
      const model: number[] = [];
      for (let k = 0; k < 30; k++) {
        if (model.length > 0 && rnd() < 0.4) {
          expect(s.pop()).toBe(model.pop());
        } else {
          const x = Math.floor(rnd() * 11) - 5;
          s.push(x);
          model.push(x);
        }
        if (model.length > 0) {
          expect(s.top()).toBe(model[model.length - 1]);
          expect(s.getMin()).toBe(Math.min(...model));
        }
        expect(s.size).toBe(model.length);
      }
    }
  });
});
