/**
 * Call stack faktorial (f0-05): fungsi murni penghasil frame untuk StackView.
 * UI di src/components/viz/CallStackViz.tsx.
 */
import type { Frame, StackData, StackItem } from '../types';

export type CallStackFrame = Frame<StackData>;

export const CALL_STACK_CODE = [
  'def fact(n):',
  '    if n <= 1:',
  '        return 1',
  '    return n * fact(n - 1)',
] as const;

export function factorialNumber(n: number): number {
  let r = 1;
  for (let k = 2; k <= n; k++) r *= k;
  return r;
}

/** Hasil fact(1..n): values[k] = k!. */
function factorials(n: number): number[] {
  const v = [1, 1];
  for (let k = 2; k <= n; k++) v[k] = v[k - 1]! * k;
  return v;
}

export function callStackFrames(n: number): CallStackFrame[] {
  const vals = factorials(Math.max(n, 1));
  const frames: CallStackFrame[] = [];
  const item = (k: number, status?: StackItem['status'], done = false): StackItem => ({
    id: `fact${k}`,
    v: done ? `fact(${k}) = ${vals[k]}` : `fact(${k})`,
    ...(status ? { status } : {}),
  });
  /** stack berisi fact(n) .. fact(top); sisanya menunggu */
  const stackTo = (top: number, topStatus?: StackItem['status'], topDone = false): StackData => {
    const items: StackItem[] = [];
    for (let k = n; k > top; k--) items.push(item(k));
    items.push(item(top, topStatus, topDone));
    return { items, topLabel: 'top' };
  };

  if (n <= 1) {
    frames.push({
      state: stackTo(1, 'selesai', true),
      message: `fact(${n}): n ≤ 1, itu base case. Langsung kembalikan 1, tanpa memanggil apa pun.`,
      line: 3,
      vars: { n, hasil: 1 },
    });
    return frames;
  }

  // Fase turun: tiap panggilan masuk ke stack.
  for (let k = n; k >= 2; k--) {
    frames.push({
      state: stackTo(k, 'aktif'),
      message:
        k === n
          ? `Panggil fact(${n}). ${n} > 1, jadi butuh hasil fact(${n - 1}) dulu. fact(${n}) menunggu di stack.`
          : `fact(${k}) dipanggil dan masuk ke puncak stack. ${k} > 1, jadi ia menunggu fact(${k - 1}).`,
      line: k === n ? 1 : 4,
      vars: { n: k, kedalaman: n - k + 1 },
    });
  }
  frames.push({
    state: stackTo(1, 'banding'),
    message:
      'fact(1) dipanggil. n ≤ 1 adalah base case: ia bisa menjawab sendiri tanpa memanggil lagi.',
    line: 2,
    vars: { n: 1, kedalaman: n },
    question: {
      text: 'fact(1) akan mengembalikan 1. Apa yang terjadi di stack setelah itu?',
      options: [
        'fact(1) keluar dari stack, fact(2) lanjut menghitung 2 × 1',
        'fact(1) tetap di stack dan fact(0) dipanggil',
        'seluruh stack langsung dikosongkan',
      ],
      answer: 0,
      why: 'Stack bekerja last in, first out: yang terakhir masuk (fact(1)) keluar lebih dulu, lalu pemanggilnya melanjutkan.',
    },
  });
  frames.push({
    state: stackTo(1, 'selesai', true),
    message:
      'Base case: fact(1) mengembalikan 1. Mulai sekarang stack mengurai dari puncak ke bawah.',
    line: 3,
    vars: { n: 1, hasil: 1 },
  });

  // Fase naik: tiap panggilan menerima hasil dan keluar.
  for (let k = 2; k <= n; k++) {
    frames.push({
      state: stackTo(k, 'selesai', true),
      message: `fact(${k - 1}) sudah keluar dengan hasil ${vals[k - 1]}. fact(${k}) menghitung ${k} × ${vals[k - 1]} = ${vals[k]}.`,
      line: 4,
      vars: { n: k, 'fact(n-1)': vals[k - 1], hasil: vals[k] },
    });
  }
  frames.push({
    state: { items: [], topLabel: 'top' },
    message: `fact(${n}) keluar. Stack kosong dan hasil akhirnya ${vals[n]}.`,
    line: 4,
    vars: { hasil: vals[n] },
  });
  return frames;
}

/**
 * Jumlah pemanggilan fib(n) dengan dan tanpa memoization (versi top-down seperti snippet fib_memo).
 * Dihitung dengan simulasi, bukan rumus, supaya selaras dengan kode.
 */
export function fibCallCount(n: number, memo: boolean): number {
  let calls = 0;
  const seen = new Set<number>();
  const go = (k: number): void => {
    calls++;
    if (k < 2) return;
    if (memo && seen.has(k)) return;
    go(k - 1);
    go(k - 2);
    seen.add(k);
  };
  go(n);
  return calls;
}
