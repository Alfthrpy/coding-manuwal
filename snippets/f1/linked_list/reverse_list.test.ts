import { describe, expect, it } from 'vitest';
import { reverseList, reverseListRecursive } from './reverse_list';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

type N = { val: number; next: N | null };
const build = (values: number[]): N | null => {
  let head: N | null = null;
  for (let i = values.length - 1; i >= 0; i--) head = { val: values[i]!, next: head };
  return head;
};
const toNodes = (head: N | null): N[] => {
  const out: N[] = [];
  for (let n = head; n !== null; n = n.next) out.push(n);
  return out;
};
const toArray = (head: N | null) => toNodes(head).map((n) => n.val);

describe.each([
  ['iteratif', reverseList],
  ['rekursif', reverseListRecursive],
] as const)('reverseList (%s)', (_name, fn) => {
  it('contoh', () => {
    expect(toArray(fn(build([1, 2, 3, 4, 5]) as never))).toEqual([5, 4, 3, 2, 1]);
    expect(toArray(fn(build([1, 2]) as never))).toEqual([2, 1]);
  });
  it('edge case', () => {
    expect(fn(null)).toBeNull();
    expect(toArray(fn(build([7]) as never))).toEqual([7]);
    expect(toArray(fn(build([2, 2, 2]) as never))).toEqual([2, 2, 2]);
    expect(toArray(fn(build([-1, 0, 2 ** 40]) as never))).toEqual([2 ** 40, 0, -1]);
  });
  it('acak vs reverse array dan node dipakai ulang', () => {
    const rnd = lcg(81);
    for (let t = 0; t < 300; t++) {
      const values = Array.from(
        { length: Math.floor(rnd() * 13) },
        () => Math.floor(rnd() * 11) - 5,
      );
      const head = build(values);
      const before = toNodes(head);
      const result = fn(head as never);
      expect(toArray(result)).toEqual([...values].reverse());
      expect(toNodes(result)).toEqual([...before].reverse());
      if (before.length > 0) expect(before[0]!.next).toBeNull();
    }
  });
});
