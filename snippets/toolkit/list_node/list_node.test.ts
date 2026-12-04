import { describe, expect, it } from 'vitest';
import { ListNode, buildList, listToArray } from './list_node';

describe('ListNode helpers', () => {
  it('contoh', () => {
    const head = buildList([1, 2, 3])!;
    expect(head.val).toBe(1);
    expect(head.next!.val).toBe(2);
    expect(head.next!.next!.val).toBe(3);
    expect(head.next!.next!.next).toBeNull();
    expect(listToArray(head)).toEqual([1, 2, 3]);
  });
  it('edge case', () => {
    expect(buildList([])).toBeNull();
    expect(listToArray(null)).toEqual([]);
    expect(listToArray(buildPair([7]))).toEqual([7]);
    expect(listToArray(buildList([-1, 0, 2 ** 40]))).toEqual([-1, 0, 2 ** 40]);
    expect(new ListNode().val).toBe(0);
    expect(new ListNode().next).toBeNull();
  });
  it('bolak-balik', () => {
    for (let n = 0; n < 8; n++) {
      const values = Array.from({ length: n }, (_, i) => i);
      expect(listToArray(buildList(values))).toEqual(values);
    }
  });
});

function buildPair(values: number[]): ListNode | null {
  return buildList(values);
}
