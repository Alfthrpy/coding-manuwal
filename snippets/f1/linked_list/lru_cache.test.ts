import { describe, expect, it } from 'vitest';
import { LRUCache } from './lru_cache';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

class Model {
  items: [number, number][] = [];
  constructor(private capacity: number) {}
  get(key: number): number {
    const i = this.items.findIndex(([k]) => k === key);
    if (i < 0) return -1;
    const [pair] = this.items.splice(i, 1);
    this.items.push(pair!);
    return pair![1];
  }
  put(key: number, value: number): void {
    const i = this.items.findIndex(([k]) => k === key);
    if (i >= 0) this.items.splice(i, 1);
    else {
      if (this.capacity <= 0) return;
      if (this.items.length === this.capacity) this.items.shift();
    }
    this.items.push([key, value]);
  }
}

describe('LRUCache', () => {
  it('contoh', () => {
    const c = new LRUCache(2);
    c.put(1, 1);
    c.put(2, 2);
    expect(c.get(1)).toBe(1);
    c.put(3, 3);
    expect(c.get(2)).toBe(-1);
    c.put(4, 4);
    expect(c.get(1)).toBe(-1);
    expect(c.get(3)).toBe(3);
    expect(c.get(4)).toBe(4);
  });
  it('edge case', () => {
    const c = new LRUCache(1);
    expect(c.get(1)).toBe(-1);
    c.put(1, 10);
    c.put(1, 20);
    expect(c.get(1)).toBe(20);
    c.put(2, 30);
    expect(c.get(1)).toBe(-1);
    expect(c.get(2)).toBe(30);
    const z = new LRUCache(0);
    z.put(1, 1);
    expect(z.get(1)).toBe(-1);
    const big = new LRUCache(2);
    big.put(2 ** 40, 2 ** 40);
    expect(big.get(2 ** 40)).toBe(2 ** 40);
  });
  it('put pada kunci yang ada menyegarkan urutan pemakaian', () => {
    const c = new LRUCache(2);
    c.put(1, 1);
    c.put(2, 2);
    c.put(1, 100);
    c.put(3, 3);
    expect(c.get(2)).toBe(-1);
    expect(c.get(1)).toBe(100);
  });
  it('acak vs model', () => {
    const rnd = lcg(84);
    for (let t = 0; t < 300; t++) {
      const cap = Math.floor(rnd() * 5);
      const c = new LRUCache(cap);
      const m = new Model(cap);
      for (let k = 0; k < 60; k++) {
        const key = Math.floor(rnd() * 6);
        if (rnd() < 0.5) {
          const val = Math.floor(rnd() * 100);
          c.put(key, val);
          m.put(key, val);
        } else {
          expect(c.get(key)).toBe(m.get(key));
        }
      }
    }
  });
});
