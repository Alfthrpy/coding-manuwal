#!/usr/bin/env node
// Pakai: npm run new:lesson -- f1-04 sliding-window ["Judul opsional"]
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { scaffoldLesson } from '../src/lib/lessons.ts';

const [id, slug, title] = process.argv.slice(2);
if (!id || !slug) {
  console.error('Pakai: npm run new:lesson -- <fN-NN> <slug> ["Judul"]');
  process.exit(1);
}
try {
  const s = scaffoldLesson(id, slug, title);
  if (existsSync(s.mdxPath)) throw new Error(`${s.mdxPath} sudah ada, tidak ditimpa`);
  mkdirSync(dirname(s.mdxPath), { recursive: true });
  mkdirSync(s.snippetDir, { recursive: true });
  writeFileSync(s.mdxPath, s.content);
  writeFileSync(`${s.snippetDir}/.gitkeep`, '');
  console.log(`Dibuat: ${s.mdxPath}\nFolder snippet: ${s.snippetDir}/`);
} catch (e) {
  console.error(`Gagal: ${e instanceof Error ? e.message : e}`);
  process.exit(1);
}
