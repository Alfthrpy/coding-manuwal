import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { loadToolkit, parseMeta } from './toolkit';

function fixture(): string {
  const root = mkdtempSync(join(tmpdir(), 'toolkit-'));
  const d = join(root, 'dsu');
  mkdirSync(d);
  writeFileSync(
    join(d, 'meta.json'),
    JSON.stringify({
      name: 'DSU',
      description: 'Union-Find',
      files: { py: 'dsu.py', ts: 'dsu.ts' },
    }),
  );
  writeFileSync(join(d, 'dsu.py'), 'class DSU: ...\n');
  writeFileSync(join(d, 'dsu.ts'), 'export class DSU {}\n');
  mkdirSync(join(root, 'tanpa-meta'));
  return root;
}

describe('toolkit', () => {
  it('memuat item dan menghapus `export` dari TS', () => {
    const items = loadToolkit(fixture());
    expect(items).toHaveLength(1);
    expect(items[0]?.slug).toBe('dsu');
    expect(items[0]?.code.ts).toBe('class DSU {}\n');
    expect(items[0]?.code.py).toContain('class DSU');
  });
  it('folder tidak ada → kosong', () => {
    expect(loadToolkit(join(tmpdir(), 'tidak-ada-xyz'))).toEqual([]);
  });
  it('meta tidak valid ditolak', () => {
    expect(() => parseMeta('x', null)).toThrow();
    expect(() => parseMeta('x', { name: 'a', description: 'b', files: {} })).toThrow();
    expect(() =>
      parseMeta('x', { name: 'a', description: 'b', files: { py: '../a.py' } }),
    ).toThrow();
    expect(() => parseMeta('x', { name: 'a', description: 'b', files: { rb: 'a.rb' } })).toThrow();
    expect(() => parseMeta('x', { description: 'b', files: { py: 'a.py' } })).toThrow();
  });
});
