import { describe, expect, it } from 'vitest';
import {
  minStackFrames,
  parenFrames,
  rpnFrames,
  stackFrames,
  twoStacksFrames,
} from './stackScenes';

const last = <T>(a: T[]): T => a[a.length - 1]!;

function validRef(s: string): boolean {
  const st: string[] = [];
  const pair: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
  for (const c of s) {
    if ('([{'.includes(c)) st.push(c);
    else if (st.pop() !== pair[c]) return false;
  }
  return st.length === 0;
}

describe('parenFrames', () => {
  it('acak vs referensi', () => {
    let seed = 3;
    const r = (m: number) => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) % m;
    const alpha = '()[]{}';
    for (let t = 0; t < 300; t++) {
      const s = Array.from({ length: r(9) }, () => alpha[r(6)]!).join('');
      const f = parenFrames(s);
      const verdict = last(f).state.result;
      expect(verdict === 'valid').toBe(validRef(s));
    }
  });
  it('contoh dari lesson', () => {
    expect(last(parenFrames('{[()]}')).state.result).toBe('valid');
    expect(last(parenFrames('{[(])}')).state.result).toBe('tidak valid');
  });
});

describe('rpnFrames', () => {
  it('contoh LeetCode: ["2","1","+","3","*"] = 9 dan ["4","13","5","/","+"] = 6', () => {
    expect(last(rpnFrames(['2', '1', '+', '3', '*'])).state.result).toBe('9');
    expect(last(rpnFrames(['4', '13', '5', '/', '+'])).state.result).toBe('6');
  });
  it('urutan operan pada pengurangan: 5 3 - = 2', () => {
    expect(last(rpnFrames(['5', '3', '-'])).state.result).toBe('2');
  });
  it('pembagian ke arah nol untuk negatif: -7 2 / = -3', () => {
    expect(last(rpnFrames(['-7', '2', '/'])).state.result).toBe('-3');
  });
  it('operan kurang tidak melempar', () => {
    expect(rpnFrames(['+']).length).toBeGreaterThan(1);
  });
});

describe('minStackFrames', () => {
  it('minimum di tiap level sama dengan min dari bawah (acak)', () => {
    let seed = 9;
    const r = (m: number) => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) % m;
    for (let t = 0; t < 150; t++) {
      const ops = Array.from({ length: r(10) }, () => (r(3) === 0 ? 'p' : r(9)) as number | 'p');
      const ref: number[] = [];
      for (const o of ops) o === 'p' ? ref.pop() : ref.push(o);
      const f = minStackFrames(ops);
      const data = last(f).state.stacks[0]!.data.items.map((x) => Number(x.v));
      const mins = last(f).state.stacks[1]!.data.items.map((x) => Number(x.v));
      expect(data).toEqual(ref);
      expect(mins).toEqual(ref.map((_, i) => Math.min(...ref.slice(0, i + 1))));
    }
  });
});

describe('twoStacksFrames', () => {
  it('urutan keluar FIFO (acak vs array.shift)', () => {
    let seed = 21;
    const r = (m: number) => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) % m;
    for (let t = 0; t < 150; t++) {
      const ops = Array.from({ length: r(12) }, () => (r(3) === 0 ? 'd' : r(9)) as number | 'd');
      const q: number[] = [];
      const out: number[] = [];
      for (const o of ops) o === 'd' ? q.length && out.push(q.shift()!) : q.push(o);
      const got = last(twoStacksFrames(ops)).vars?.['urutan keluar'];
      expect(got).toBe(out.join(', ') || '-');
    }
  });
  it('stackFrames memetakan teks ke operasi', () => {
    expect(last(stackFrames('twostacks', '1 2 d 3 d d')).vars?.['urutan keluar']).toBe('1, 2, 3');
  });
});
