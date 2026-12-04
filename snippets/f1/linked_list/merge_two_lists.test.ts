import { describe, expect, it } from 'vitest';
import { mergeTwoLists } from './merge_two_lists';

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
const merge = (a: N | null, b: N | null) => mergeTwoLists(a as never, b as never) as N | null;

describe('mergeTwoLists', () => {
  it('contoh', () => {
    expect(toArray(merge(build([1, 2, 4]), build([1, 3, 4])))).toEqual([1, 1, 2, 3, 4, 4]);
  });
  it('edge case', () => {
    expect(merge(null, null)).toBeNull();
    expect(toArray(merge(null, build([0])))).toEqual([0]);
    expect(toArray(merge(build([0]), null))).toEqual([0]);
    expect(toArray(merge(build([1, 2, 3]), build([4, 5])))).toEqual([1, 2, 3, 4, 5]);
    expect(toArray(merge(build([4, 5]), build([1, 2, 3])))).toEqual([1, 2, 3, 4, 5]);
    expect(toArray(merge(build([-3, 2 ** 40]), build([-3, 5])))).toEqual([-3, -3, 5, 2 ** 40]);
  });
  it('stabil untuk nilai sama: list pertama dulu', () => {
    const a = build([1, 1])!;
    const b = build([1])!;
    const aNodes = toNodes(a);
    const merged = toNodes(merge(a, b));
    expect(merged[0]).toBe(aNodes[0]);
    expect(merged[1]).toBe(aNodes[1]);
    expect(merged[2]).toBe(b);
  });
  it('acak vs sort', () => {
    const rnd = lcg(82);
    const arr = () =>
      Array.from({ length: Math.floor(rnd() * 9) }, () => Math.floor(rnd() * 11) - 5).sort(
        (p, q) => p - q,
      );
    for (let t = 0; t < 400; t++) {
      const x = arr();
      const y = arr();
      expect(toArray(merge(build(x), build(y)))).toEqual([...x, ...y].sort((p, q) => p - q));
    }
  });
});
