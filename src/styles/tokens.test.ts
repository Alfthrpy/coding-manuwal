import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { syntaxPalette } from './ec-theme.mjs';

const css = readFileSync(new URL('./tokens.css', import.meta.url), 'utf8');

function block(selector: string): Record<string, string> {
  const start = css.indexOf(selector);
  const body = css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start));
  return Object.fromEntries([...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]]));
}

describe('ec-theme mencerminkan tokens.css', () => {
  const dark = block(":root[data-theme='dark']");
  const light = block(":root[data-theme='light']");
  for (const [mode, tokens] of [
    ['dark', dark],
    ['light', light],
  ] as const) {
    it(mode, () => {
      const p = (syntaxPalette as Record<string, Record<string, string>>)[mode]!;
      expect(p['bg']).toBe(tokens['bg-2']);
      expect(p['ink']).toBe(tokens['ink']);
      for (const k of ['kw', 'fn', 'str', 'num', 'cm']) expect(p[k]).toBe(tokens[k]);
    });
  }
});
