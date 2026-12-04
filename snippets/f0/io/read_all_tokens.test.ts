import { describe, expect, it } from 'vitest';
import { makeReader } from './read_all_tokens';

describe('makeReader', () => {
  it('contoh', () => {
    const next = makeReader('3\n10 20\n30\n');
    expect([next(), next(), next(), next()]).toEqual(['3', '10', '20', '30']);
  });
  it('whitespace dan input habis', () => {
    const next = makeReader('  a \r\n\n b\t c ');
    expect([next(), next(), next()]).toEqual(['a', 'b', 'c']);
    expect(() => next()).toThrow('input habis');
    expect(() => makeReader('')()).toThrow('input habis');
  });
});
