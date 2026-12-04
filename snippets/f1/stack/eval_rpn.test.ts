import { describe, expect, it } from 'vitest';
import { evalRpn } from './eval_rpn';

function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function gen(rnd: () => number, depth: number): [string[], number] {
  if (depth === 0 || rnd() < 0.3) {
    const n = Math.floor(rnd() * 19) - 9;
    return [[String(n)], n];
  }
  const [lt, lv] = gen(rnd, depth - 1);
  const [rt, rv] = gen(rnd, depth - 1);
  let op = '+-*/'[Math.floor(rnd() * 4)]!;
  if (op === '/') {
    if (rv === 0) op = '+';
    else {
      const q = Math.floor(Math.abs(lv) / Math.abs(rv));
      return [[...lt, ...rt, '/'], lv < 0 !== rv < 0 ? -q + 0 : q];
    }
  }
  const val = op === '+' ? lv + rv : op === '-' ? lv - rv : lv * rv;
  return [[...lt, ...rt, op], val];
}

describe('evalRpn', () => {
  it('contoh', () => {
    expect(evalRpn(['2', '1', '+', '3', '*'])).toBe(9);
    expect(evalRpn(['4', '13', '5', '/', '+'])).toBe(6);
    expect(evalRpn(['10', '6', '9', '3', '+', '-11', '*', '/', '*', '17', '+', '5', '+'])).toBe(22);
  });
  it('edge case', () => {
    expect(evalRpn(['7'])).toBe(7);
    expect(evalRpn(['-7', '2', '/'])).toBe(-3);
    expect(evalRpn(['7', '-2', '/'])).toBe(-3);
    expect(evalRpn(['-7', '-2', '/'])).toBe(3);
    expect(evalRpn(['1', '2', '-'])).toBe(-1);
    expect(Object.is(evalRpn(['0', '5', '/']), 0)).toBe(true); // bukan -0
    expect(Object.is(evalRpn(['-1', '5', '/']), 0)).toBe(true); // -1 / 5 dipotong ke 0, bukan -0
  });
  it('acak vs pohon ekspresi', () => {
    const rnd = lcg(63);
    for (let t = 0; t < 500; t++) {
      const [tokens, value] = gen(rnd, 4);
      expect(evalRpn(tokens)).toBe(value);
    }
  });
});
