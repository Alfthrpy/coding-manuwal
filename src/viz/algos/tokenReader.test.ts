import { describe, expect, it } from 'vitest';
import { TOKEN_DEFAULT, tokenFrames } from './tokenReader';

const last = <T>(a: T[]): T => a[a.length - 1]!;

describe('tokenFrames', () => {
  it('array: n lalu n angka terbaca utuh, semua token terpakai', () => {
    const f = tokenFrames(TOKEN_DEFAULT.array, 'array');
    expect(last(f).vars?.arr).toBe('[10, 20, 30, 40]');
    expect(last(f).message).toContain('Semua token terpakai');
    expect(last(f).state.cells.every((c) => c.status === 'selesai')).toBe(true);
  });
  it('pemisah baris dan spasi setara', () => {
    const a = last(tokenFrames('2\n7 8', 'array')).vars?.arr;
    const b = last(tokenFrames('2 7\n8', 'array')).vars?.arr;
    expect(a).toBe(b);
  });
  it('token kurang menghasilkan pesan IndexError', () => {
    const f = tokenFrames('5 1 2', 'array');
    expect(last(f).message).toContain('IndexError');
  });
  it('input kosong aman', () => {
    expect(last(tokenFrames('', 'array')).message).toContain('IndexError');
    expect(last(tokenFrames('', 'queries')).message).toContain('IndexError');
  });
  it('queries: tiap query memakai 2 token', () => {
    const f = tokenFrames(TOKEN_DEFAULT.queries, 'queries');
    expect(last(f).vars?.queries).toBe('(1, 2) (2, 3)');
    expect(f.filter((x) => x.message.startsWith('Query ke-')).length).toBe(2);
  });
  it('token berlebih dilaporkan', () => {
    expect(last(tokenFrames('1 9 9 9', 'array')).message).toContain(
      '2 token tak terpakai'.replace('2', '2'),
    );
  });
});
