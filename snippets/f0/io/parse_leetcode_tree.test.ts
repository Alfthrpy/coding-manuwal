import { describe, expect, it } from 'vitest';
import { parseTree, treeToList } from './parse_leetcode_tree';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('parseTree', () => {
  it('contoh', () => {
    const root = parseTree('[1,null,2,3]')!;
    expect(root.val).toBe(1);
    expect(root.left).toBeNull();
    expect(root.right!.val).toBe(2);
    expect(root.right!.left!.val).toBe(3);
    expect(treeToList(root)).toEqual([1, null, 2, 3]);
  });
  it('edge case', () => {
    expect(parseTree('[]')).toBeNull();
    expect(parseTree('')).toBeNull();
    expect(treeToList(null)).toEqual([]);
    expect(treeToList(parseTree('[5]'))).toEqual([5]);
    expect(treeToList(parseTree(' [ -1 , 2 , null , -3 ] '))).toEqual([-1, 2, null, -3]);
  });
  it('round trip acak', () => {
    const rnd = lcg(5);
    const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
    for (let t = 0; t < 200; t++) {
      const items: (number | null)[] = [int(-9, 9)];
      let slots = 2;
      for (let k = 0; k < int(0, 14) && slots > 0; k++) {
        if (rnd() < 0.3) {
          items.push(null);
          slots--;
        } else {
          items.push(int(-9, 9));
          slots++;
        }
      }
      while (items.length > 0 && items[items.length - 1] === null) items.pop();
      const text = `[${items.map((x) => (x === null ? 'null' : x)).join(',')}]`;
      expect(treeToList(parseTree(text))).toEqual(items);
    }
  });
});
