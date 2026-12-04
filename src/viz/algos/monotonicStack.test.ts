import { describe, expect, it } from 'vitest';
import { monotonicStackFrames, nextGreater, MONOTONIC_STACK_CODE } from './monotonicStack';

const last = <T>(a: T[]): T => a[a.length - 1]!;

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function brute(nums: number[]): number[] {
  return nums.map((x, i) => {
    for (let j = i + 1; j < nums.length; j++) if (nums[j]! > x) return nums[j]!;
    return -1;
  });
}

const resultOf = (nums: number[]) =>
  last(monotonicStackFrames(nums)).state.result.cells.map((c) => c.v);

describe('monotonicStackFrames', () => {
  it('[2, 1, 2, 4, 3] -> [4, 2, 4, -1, -1]', () => {
    expect(nextGreater([2, 1, 2, 4, 3])).toEqual([4, 2, 4, -1, -1]);
    expect(resultOf([2, 1, 2, 4, 3])).toEqual([4, 2, 4, -1, -1]);
  });

  it('edge case: kosong, satu elemen, semua sama, naik, turun', () => {
    expect(monotonicStackFrames([])).toHaveLength(1);
    expect(resultOf([5])).toEqual([-1]);
    expect(resultOf([3, 3, 3])).toEqual([-1, -1, -1]); // strict: yang sama tidak dianggap lebih besar
    expect(resultOf([1, 2, 3])).toEqual([2, 3, -1]);
    expect(resultOf([3, 2, 1])).toEqual([-1, -1, -1]);
  });

  it('acak vs brute force', () => {
    const rnd = lcg(17);
    for (let t = 0; t < 300; t++) {
      const nums = Array.from({ length: Math.floor(rnd() * 10) }, () => Math.floor(rnd() * 9) - 4);
      expect(nextGreater(nums)).toEqual(brute(nums));
      if (nums.length > 0) expect(resultOf(nums)).toEqual(brute(nums));
    }
  });

  it('invarian: nilai di stack tidak pernah bertambah dari bawah ke atas (setelah push)', () => {
    const f = monotonicStackFrames([5, 3, 8, 6, 2, 9, 1, 4]);
    for (const fr of f.filter((x) => x.line === 7)) {
      const v = fr.state.stack.items.map((it) => Number(it.v));
      for (let k = 1; k < v.length; k++) expect(v[k]!).toBeLessThanOrEqual(v[k - 1]!);
    }
  });

  it('tiap elemen di-push sekali dan di-pop paling banyak sekali: frame <= 4n + 2', () => {
    const nums = [1, 2, 3, 4, 5, 4, 3, 2, 1, 9];
    expect(monotonicStackFrames(nums).length).toBeLessThanOrEqual(4 * nums.length + 2);
  });

  it('pertanyaan: jawaban selalu "di-pop" dan frame berikutnya benar-benar memop', () => {
    const f = monotonicStackFrames([2, 1, 2, 4, 3]);
    f.forEach((fr, i) => {
      if (!fr.question) return;
      expect(fr.question.answer).toBe(0);
      expect(f[i + 1]!.state.stack.items.length).toBe(fr.state.stack.items.length - 1);
    });
  });

  it('pesan ada dan nomor baris valid', () => {
    for (const fr of monotonicStackFrames([3, 1, 4])) {
      expect(fr.message.length).toBeGreaterThan(5);
      expect(fr.line).toBeGreaterThanOrEqual(1);
      expect(fr.line).toBeLessThanOrEqual(MONOTONIC_STACK_CODE.length);
    }
  });
});
