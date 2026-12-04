import { describe, expect, it } from 'vitest';
import { QueueTwoStacks } from './queue_two_stacks';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('QueueTwoStacks', () => {
  it('contoh', () => {
    const q = new QueueTwoStacks();
    q.push(1);
    q.push(2);
    expect(q.peek()).toBe(1);
    expect(q.pop()).toBe(1);
    expect(q.empty()).toBe(false);
    expect(q.pop()).toBe(2);
    expect(q.empty()).toBe(true);
  });
  it('edge case', () => {
    const q = new QueueTwoStacks();
    expect(q.empty()).toBe(true);
    expect(() => q.pop()).toThrow();
    expect(() => q.peek()).toThrow();
    q.push(1);
    expect(q.pop()).toBe(1);
    q.push(2);
    q.push(3);
    expect(q.pop()).toBe(2);
  });
  it('acak vs model', () => {
    const rnd = lcg(72);
    for (let t = 0; t < 300; t++) {
      const q = new QueueTwoStacks();
      const model: number[] = [];
      for (let k = 0; k < 40; k++) {
        if (model.length > 0 && rnd() < 0.45) {
          expect(q.pop()).toBe(model.shift());
        } else {
          const x = Math.floor(rnd() * 100);
          q.push(x);
          model.push(x);
        }
        expect(q.empty()).toBe(model.length === 0);
        if (model.length > 0) expect(q.peek()).toBe(model[0]);
      }
    }
  });
});
