/**
 * Monotonic stack: next greater element untuk tiap indeks.
 * Fungsi murni penghasil frame; UI di src/components/viz/MonotonicStackViz.tsx.
 */
import type { ArrayData, Cell, Frame, Status, StackData } from '../types';

export type MonoData = { input: ArrayData; stack: StackData; result: ArrayData };
export type MonoFrame = Frame<MonoData>;

export const MONOTONIC_STACK_CODE = [
  'def next_greater(nums):',
  '    res = [-1] * len(nums)',
  '    stack = []  # indeks; nilainya menurun dari bawah ke atas',
  '    for i, x in enumerate(nums):',
  '        while stack and nums[stack[-1]] < x:',
  '            res[stack.pop()] = x',
  '        stack.append(i)',
  '    return res',
] as const;

/** Jawaban tanpa frame (pembanding di test): -1 bila tidak ada yang lebih besar di kanan. */
export function nextGreater(nums: number[]): number[] {
  const res = new Array<number>(nums.length).fill(-1);
  const stack: number[] = [];
  nums.forEach((x, i) => {
    while (stack.length && nums[stack[stack.length - 1]!]! < x) res[stack.pop()!] = x;
    stack.push(i);
  });
  return res;
}

export function monotonicStackFrames(nums: number[]): MonoFrame[] {
  const n = nums.length;
  const frames: MonoFrame[] = [];
  const stack: number[] = [];
  const res: (number | null)[] = new Array<number | null>(n).fill(null);
  const resStatus: Record<number, Status> = {};

  const inputCells = (special: Record<number, Status> = {}): Cell[] =>
    nums.map((v, i) => (special[i] ? { v, status: special[i] } : { v }));
  const resultData = (): ArrayData => ({
    cells: res.map((v, i) => {
      const cell: Cell = { v: v === null ? '?' : v };
      if (resStatus[i]) cell.status = resStatus[i];
      return cell;
    }),
    pointers: {},
  });
  const stackData = (special: Record<number, Status> = {}): StackData => ({
    items: stack.map((idx) => {
      const item = { id: `i${idx}`, v: nums[idx]! };
      return special[idx] ? { ...item, status: special[idx] } : item;
    }),
  });
  const push = (
    i: number | null,
    inputSpecial: Record<number, Status>,
    stackSpecial: Record<number, Status>,
    message: string,
    line: number,
    question?: MonoFrame['question'],
  ) => {
    const frame: MonoFrame = {
      state: {
        input: {
          cells: inputCells(inputSpecial),
          pointers: i === null ? {} : { i },
          moved: i === null ? [] : ['i'],
        },
        stack: stackData(stackSpecial),
        result: resultData(),
      },
      message,
      line,
      vars: {
        i: i ?? '-',
        x: i === null ? '-' : nums[i]!,
        stack: `[${stack.map((k) => nums[k]).join(', ')}]`,
      },
    };
    if (question) frame.question = question;
    frames.push(frame);
  };

  push(
    null,
    {},
    {},
    n === 0
      ? 'Array kosong, tidak ada yang diproses.'
      : 'Stack kosong. Untuk tiap angka, kita pop semua angka di stack yang lebih kecil: angka ini adalah next greater mereka.',
    3,
  );

  for (let i = 0; i < n; i++) {
    const x = nums[i]!;
    while (stack.length && nums[stack[stack.length - 1]!]! < x) {
      const top = stack[stack.length - 1]!;
      push(
        i,
        { [i]: 'banding', [top]: 'banding' },
        { [top]: 'banding' },
        `Baca ${x}. Top stack adalah ${nums[top]}, lebih kecil dari ${x}.`,
        5,
        {
          text: `Apa yang terjadi pada ${nums[top]} di top stack?`,
          options: [`Di-pop, karena ${x} adalah next greater-nya`, 'Tetap di stack'],
          answer: 0,
          why: `${x} adalah angka pertama di kanan ${nums[top]} yang lebih besar, jadi jawaban untuk ${nums[top]} sudah pasti dan ia boleh keluar.`,
        },
      );
      stack.pop();
      res[top] = x;
      resStatus[top] = 'selesai';
      push(
        i,
        { [i]: 'aktif', [top]: 'selesai' },
        {},
        `Pop ${nums[top]} dari stack. next greater untuk indeks ${top} adalah ${x}.`,
        6,
      );
    }
    stack.push(i);
    const below = stack.length > 1 ? nums[stack[stack.length - 2]!] : undefined;
    push(
      i,
      { [i]: 'aktif' },
      { [i]: 'aktif' },
      below === undefined
        ? `Stack kosong, push ${x}. Jawaban untuk ${x} belum diketahui.`
        : `Top stack (${below}) tidak lebih kecil dari ${x}, berhenti memop. Push ${x}; stack tetap menurun dari bawah ke atas.`,
      7,
    );
  }

  if (n > 0) {
    for (const idx of stack) {
      res[idx] = -1;
      resStatus[idx] = 'buang';
    }
    push(
      null,
      {},
      Object.fromEntries(stack.map((idx) => [idx, 'buang' as Status])),
      stack.length
        ? 'Semua angka sudah dibaca. Angka yang masih di stack tidak punya next greater di kanan, jadi jawabannya -1.'
        : 'Semua angka sudah dibaca dan stack kosong: setiap angka punya next greater.',
      8,
    );
  }
  return frames;
}
