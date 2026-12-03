import { describe, expect, it } from 'vitest';
import {
  cellLabel,
  changedVars,
  clamp,
  formatVar,
  keyTarget,
  layoutBinaryTree,
  makeGrid,
  maxPointerLevel,
  midpoint,
  parseInteger,
  parseNumberList,
  placePointers,
  tween,
} from './helpers';

describe('parseNumberList', () => {
  it('menerima pemisah koma, spasi, titik koma, dan negatif', () => {
    expect(parseNumberList('1, 3  4;-6')).toEqual({ ok: true, value: [1, 3, 4, -6] });
  });
  it('kosong -> daftar kosong (valid)', () => {
    expect(parseNumberList('')).toEqual({ ok: true, value: [] });
  });
  it('menolak non-angka dan desimal', () => {
    expect(parseNumberList('1, a').ok).toBe(false);
    expect(parseNumberList('1.5').ok).toBe(false);
  });
  it('batas jumlah', () => {
    const r = parseNumberList(Array.from({ length: 21 }, (_, i) => i).join(','));
    expect(r.ok).toBe(false);
    expect(parseNumberList(Array.from({ length: 20 }, (_, i) => i).join(',')).ok).toBe(true);
  });
  it('terurut: pesan menyebut angka bermasalah; duplikat boleh', () => {
    const r = parseNumberList('1, 15, 2', { sorted: true });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toContain('2 muncul setelah 15');
    expect(parseNumberList('1, 1, 2', { sorted: true }).ok).toBe(true);
  });
  it('angka terlalu besar ditolak', () => {
    expect(parseNumberList('99999999999').ok).toBe(false);
  });
});

describe('parseInteger', () => {
  it('valid dan tidak valid', () => {
    expect(parseInteger(' -7 ')).toEqual({ ok: true, value: -7 });
    expect(parseInteger('x').ok).toBe(false);
    expect(parseInteger('').ok).toBe(false);
  });
});

describe('placePointers', () => {
  it('menumpuk pointer di indeks sama dan membuang indeks di luar array', () => {
    const p = placePointers({ L: 2, R: 2, X: 9, Y: -1 }, 5);
    expect(p).toEqual([
      { name: 'L', index: 2, level: 0 },
      { name: 'R', index: 2, level: 1 },
    ]);
    expect(maxPointerLevel(p)).toBe(1);
    expect(maxPointerLevel([])).toBe(0);
  });
});

describe('keyTarget', () => {
  it('navigasi dan batas', () => {
    expect(keyTarget('ArrowRight', 0, 3)).toBe(1);
    expect(keyTarget('ArrowRight', 2, 3)).toBe(2);
    expect(keyTarget('ArrowLeft', 0, 3)).toBe(0);
    expect(keyTarget('Home', 2, 3)).toBe(0);
    expect(keyTarget('End', 0, 3)).toBe(2);
    expect(keyTarget('a', 0, 3)).toBeNull();
    expect(keyTarget('End', 0, 0)).toBe(0);
  });
});

describe('tween dan changedVars', () => {
  it('tween: ujung, tengah dengan easing, non-angka', () => {
    expect(tween(0, 10, 0)).toBe(0);
    expect(tween(0, 10, 1)).toBe(10);
    expect(tween(0, 10, 0.5) as number).toBeGreaterThan(5);
    expect(tween('a', 'b', 0.2)).toBe('b');
  });
  it('changedVars', () => {
    expect(changedVars({ a: 1, b: 2 }, { a: 1, b: 3, c: 1 })).toEqual(['b', 'c']);
    expect(changedVars(undefined, { a: 1 })).toEqual([]);
  });
  it('formatVar dan clamp', () => {
    expect(formatVar(undefined)).toBe('–');
    expect(formatVar([1, 2])).toBe('[1,2]');
    expect(clamp(5, 0, 3)).toBe(3);
  });
});

describe('cellLabel', () => {
  it('menggabungkan indeks, nilai, status, pointer', () => {
    expect(cellLabel(4, 11, 'banding', ['R'])).toBe('indeks 4, 11, dibandingkan, pointer R');
    expect(cellLabel(0, 'a')).toBe('indeks 0, a');
  });
});

describe('layoutBinaryTree', () => {
  it('pohon [4,2,6,1,3]: root tengah, anak kiri-kanan, kedalaman naik', () => {
    const { nodes, edges } = layoutBinaryTree([4, 2, 6, 1, 3]);
    expect(nodes).toHaveLength(5);
    expect(edges).toHaveLength(4);
    const by = Object.fromEntries(nodes.map((n) => [n.label, n]));
    expect(by[1]!.x).toBeLessThan(by[2]!.x);
    expect(by[2]!.x).toBeLessThan(by[3]!.x);
    expect(by[3]!.x).toBeLessThan(by[4]!.x);
    expect(by[4]!.x).toBeLessThan(by[6]!.x);
    expect(by[4]!.y).toBeLessThan(by[2]!.y);
    expect(by[2]!.y).toBe(by[6]!.y);
  });
  it('null dilewati, kosong, satu simpul', () => {
    const t = layoutBinaryTree([1, null, 2, null, 3]);
    expect(t.nodes).toHaveLength(3);
    expect(t.edges).toEqual([
      ['n0', 'n2'],
      ['n2', 'n4'],
    ]);
    expect(layoutBinaryTree([]).nodes).toEqual([]);
    expect(layoutBinaryTree([null]).nodes).toEqual([]);
    expect(layoutBinaryTree([7]).nodes[0]).toMatchObject({ x: 50, y: 50 });
  });
  it('semua koordinat dalam 0..100', () => {
    for (const n of layoutBinaryTree([1, 2, 3, 4, 5, 6, 7, 8]).nodes) {
      expect(n.x).toBeGreaterThanOrEqual(0);
      expect(n.x).toBeLessThanOrEqual(100);
      expect(n.y).toBeGreaterThanOrEqual(0);
      expect(n.y).toBeLessThanOrEqual(100);
    }
  });
});

describe('midpoint dan makeGrid', () => {
  it('midpoint', () =>
    expect(midpoint({ x: 0, y: 10 }, { x: 10, y: 30 })).toEqual({ x: 5, y: 20 }));
  it('makeGrid membuat sel independen', () => {
    const g = makeGrid(2, 3, () => ({ v: 0 }));
    expect(g).toHaveLength(2);
    expect(g[0]).toHaveLength(3);
    g[0]![0]!.v = 9;
    expect(g[1]![0]!.v).toBe(0);
  });
});
