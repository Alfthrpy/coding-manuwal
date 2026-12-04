import { describe, expect, it } from 'vitest';
import { Deque } from './deque';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('Deque', () => {
  it('contoh: FIFO dan kedua ujung', () => {
    const d = new Deque<number>();
    d.pushBack(1);
    d.pushBack(2);
    d.pushFront(0);
    expect(d.toArray()).toEqual([0, 1, 2]);
    expect(d.popFront()).toBe(0);
    expect(d.popBack()).toBe(2);
    expect(d.peekFront()).toBe(1);
    expect(d.peekBack()).toBe(1);
    expect(d.size).toBe(1);
  });

  it('edge case: kosong', () => {
    const d = new Deque<number>();
    expect(d.isEmpty()).toBe(true);
    expect(d.popFront()).toBeUndefined();
    expect(d.popBack()).toBeUndefined();
    expect(d.peekFront()).toBeUndefined();
    expect(d.peekBack()).toBeUndefined();
    expect(d.at(0)).toBeUndefined();
    d.pushFront(7);
    expect(d.popBack()).toBe(7);
    expect(d.isEmpty()).toBe(true);
  });

  it('tumbuh melewati kapasitas awal tanpa merusak urutan (kapasitas 1)', () => {
    const d = new Deque<number>(1);
    for (let i = 0; i < 100; i++) i % 2 === 0 ? d.pushBack(i) : d.pushFront(i);
    const expected: number[] = [];
    for (let i = 0; i < 100; i++) i % 2 === 0 ? expected.push(i) : expected.unshift(i);
    expect(d.toArray()).toEqual(expected);
    expect(d.at(0)).toBe(expected[0]);
    expect(d.at(99)).toBe(expected[99]);
    expect(d.at(100)).toBeUndefined();
  });

  it('pemakaian sebagai antrean panjang: 200.000 operasi tidak lambat (bukan shift)', () => {
    const d = new Deque<number>();
    let sum = 0;
    for (let i = 0; i < 200_000; i++) {
      d.pushBack(i);
      if (i % 2 === 1) sum += d.popFront()!;
    }
    expect(d.size).toBe(100_000);
    expect(sum).toBeGreaterThan(0);
  });

  it('acak vs model array', () => {
    const rnd = lcg(71);
    for (let t = 0; t < 200; t++) {
      const d = new Deque<number>(1 + Math.floor(rnd() * 4));
      const model: number[] = [];
      for (let k = 0; k < 60; k++) {
        const r = rnd();
        const x = Math.floor(rnd() * 100);
        if (r < 0.3) {
          d.pushBack(x);
          model.push(x);
        } else if (r < 0.55) {
          d.pushFront(x);
          model.unshift(x);
        } else if (r < 0.8) {
          expect(d.popFront()).toBe(model.shift());
        } else {
          expect(d.popBack()).toBe(model.pop());
        }
        expect(d.size).toBe(model.length);
        expect(d.peekFront()).toBe(model[0]);
        expect(d.peekBack()).toBe(model[model.length - 1]);
      }
      expect(d.toArray()).toEqual(model);
    }
  });
});
