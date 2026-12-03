/** Memuat item Toolkit dari snippets/toolkit/<item>/meta.json (dipakai saat build). */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

export interface ToolkitMeta {
  name: string; // nama tampilan, mis. "DSU (Union-Find)"
  description: string;
  complexity?: string; // mis. "find/union ≈ O(α(n))"
  lesson?: string; // id lesson terkait, mis. "f5-04"
  files: { py?: string; ts?: string }; // nama file di folder item
}

export interface ToolkitItem extends ToolkitMeta {
  slug: string;
  code: { py?: string; ts?: string };
}

export function parseMeta(slug: string, raw: unknown): ToolkitMeta {
  const fail = (m: string): never => {
    throw new Error(`toolkit/${slug}/meta.json: ${m}`);
  };
  if (typeof raw !== 'object' || raw === null) return fail('harus berupa objek');
  const o = raw as Record<string, unknown>;
  if (typeof o.name !== 'string' || !o.name) fail('name wajib');
  if (typeof o.description !== 'string' || !o.description) fail('description wajib');
  const files = o.files as Record<string, unknown> | undefined;
  if (!files || typeof files !== 'object') return fail('files wajib');
  for (const k of Object.keys(files)) {
    if (k !== 'py' && k !== 'ts') fail(`bahasa tidak dikenal: ${k}`);
    const f = files[k];
    if (typeof f !== 'string' || f.includes('/') || f.includes('..'))
      fail(`nama file ${k} tidak valid`);
  }
  if (!files.py && !files.ts) fail('minimal satu file (py/ts)');
  return {
    name: o.name as string,
    description: o.description as string,
    ...(typeof o.complexity === 'string' ? { complexity: o.complexity } : {}),
    ...(typeof o.lesson === 'string' ? { lesson: o.lesson } : {}),
    files: files as ToolkitMeta['files'],
  };
}

export function loadToolkit(dir = 'snippets/toolkit'): ToolkitItem[] {
  if (!existsSync(dir)) return [];
  const items: ToolkitItem[] = [];
  for (const slug of readdirSync(dir).sort()) {
    const folder = join(dir, slug);
    const metaPath = join(folder, 'meta.json');
    if (!statSync(folder).isDirectory() || !existsSync(metaPath)) continue;
    const meta = parseMeta(slug, JSON.parse(readFileSync(metaPath, 'utf8')));
    const code: ToolkitItem['code'] = {};
    for (const lang of ['py', 'ts'] as const) {
      const f = meta.files[lang];
      if (f) code[lang] = readFileSync(join(folder, f), 'utf8').replace(/^export /gm, '');
    }
    items.push({ ...meta, slug, code });
  }
  return items;
}
