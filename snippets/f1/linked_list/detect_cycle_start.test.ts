import { describe, expect, it } from 'vitest';
import { detectCycleStart } from './detect_cycle_start';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

type N = { val: number; next: N | null };

/** n node bernilai 0..n-1; ekor menunjuk node indeks pos (pos < 0: tanpa siklus). */
function build(n: number, pos: number): { head: N | null; nodes: N[] } {
  const nodes: N[] = Array.from({ length: n }, (_, i) => ({ val: i, next: null }));
  for (let i = 0; i + 1 < n; i++) nodes[i]!.next = nodes[i + 1]!;
  if (n > 0 && pos >= 0) nodes[n - 1]!.next = nodes[pos]!;
  return { head: nodes[0] ?? null, nodes };
}
const detect = (head: N | null) => detectCycleStart(head as never) as N | null;

describe('detectCycleStart', () => {
  it('contoh', () => {
    let b = build(4, 1);
    expect(detect(b.head)).toBe(b.nodes[1]);
    b = build(2, 0);
    expect(detect(b.head)).toBe(b.nodes[0]);
  });
  it('edge case', () => {
    expect(detect(null)).toBeNull();
    expect(detect(build(1, -1).head)).toBeNull();
    const self = build(1, 0);
    expect(detect(self.head)).toBe(self.nodes[0]);
    expect(detect(build(2, -1).head)).toBeNull();
  });
  it('acak vs posisi yang diketahui', () => {
    const rnd = lcg(83);
    for (let t = 0; t < 500; t++) {
      const n = Math.floor(rnd() * 13);
      const pos = n === 0 ? -1 : Math.floor(rnd() * (n + 1)) - 1;
      const { head, nodes } = build(n, pos);
      expect(detect(head)).toBe(n > 0 && pos >= 0 ? nodes[pos] : null);
    }
  });
});
