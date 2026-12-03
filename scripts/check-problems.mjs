#!/usr/bin/env node
// Validasi frontmatter `problems` semua lesson. Exit 1 bila ada error; warning hanya dicetak.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { parseFrontmatter, validateLesson } from '../src/lib/lessons.ts';

const root = 'src/content/docs';
function* walk(dir) {
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (name.endsWith('.mdx') || name.endsWith('.md')) yield p;
  }
}

const seen = new Map();
const issues = [];
let files = 0;
for (const file of walk(root)) {
  files++;
  try {
    issues.push(...validateLesson(file, parseFrontmatter(readFileSync(file, 'utf8')), seen));
  } catch (e) {
    issues.push({ level: 'error', file, message: `frontmatter tidak bisa dibaca: ${e.message}` });
  }
}
const errors = issues.filter((i) => i.level === 'error');
const warns = issues.filter((i) => i.level === 'warn');
for (const i of issues)
  console.log(`${i.level === 'error' ? 'ERROR' : 'warn '} ${i.file}: ${i.message}`);
console.log(`check-problems: ${files} file, ${errors.length} error, ${warns.length} warning`);
process.exit(errors.length ? 1 : 0);
