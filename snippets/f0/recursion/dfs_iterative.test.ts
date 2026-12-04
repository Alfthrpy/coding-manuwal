import { describe, expect, it } from 'vitest';
import { dfsIterative } from './dfs_iterative';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function dfsRecursive(adj: number[][], u: number, seen: boolean[], order: number[]): void {
  seen[u] = true;
  order.push(u);
  for (const v of adj[u]!) if (!seen[v]) dfsRecursive(adj, v, seen, order);
}

describe('dfsIterative', () => {
  it('contoh dan edge case', () => {
    expect(dfsIterative([[]], 0)).toEqual([0]);
    expect(dfsIterative([[1, 2], [3], [3], []], 0)).toEqual([0, 1, 3, 2]);
    expect(dfsIterative([[0]], 0)).toEqual([0]);
    expect(dfsIterative([[1], [0], []], 0)).toEqual([0, 1]);
  });
  it('rantai sangat dalam tidak stack overflow', () => {
    const n = 100_000;
    const adj = Array.from({ length: n }, (_, i) => (i + 1 < n ? [i + 1] : []));
    const order = dfsIterative(adj, 0);
    expect(order.length).toBe(n);
    expect(order[n - 1]).toBe(n - 1);
  });
  it('acak vs versi rekursif', () => {
    const rnd = lcg(3);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 300; t++) {
      const n = int(1, 10);
      const adj = Array.from({ length: n }, () =>
        Array.from({ length: int(0, 3) }, () => int(0, n - 1)),
      );
      const order: number[] = [];
      dfsRecursive(adj, 0, new Array(n).fill(false), order);
      expect(dfsIterative(adj, 0)).toEqual(order);
    }
  });
});
