import { describe, expect, it } from 'vitest';
import {
  backtrackingFrames,
  backtrackingResults,
  BACKTRACK_CODE,
  BACKTRACK_MAX,
  type BacktrackMode,
} from './backtracking';

const last = <T>(a: T[]): T => a[a.length - 1]!;
const canon = (lists: number[][]): string[] => lists.map((x) => JSON.stringify(x)).sort();

function factorial(n: number): number {
  return n <= 1 ? 1 : n * factorial(n - 1);
}

describe('backtrackingResults', () => {
  it('subsets [1, 2, 3]: 8 subset', () => {
    expect(canon(backtrackingResults([1, 2, 3], 'subsets'))).toEqual(
      canon([[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]]),
    );
  });
  it('permutasi [1, 2, 3]: 6 permutasi', () => {
    expect(canon(backtrackingResults([1, 2, 3], 'permutations'))).toEqual(
      canon([
        [1, 2, 3],
        [1, 3, 2],
        [2, 1, 3],
        [2, 3, 1],
        [3, 1, 2],
        [3, 2, 1],
      ]),
    );
  });
  it('urutan hasil = urutan kunjungan DFS (leksikografis untuk input terurut)', () => {
    expect(backtrackingResults([1, 2, 3], 'permutations')[0]).toEqual([1, 2, 3]);
    expect(backtrackingResults([1, 2], 'subsets')).toEqual([[], [1], [1, 2], [2]]);
  });
});

describe.each<BacktrackMode>(['subsets', 'permutations'])('backtrackingFrames (%s)', (mode) => {
  const max = BACKTRACK_MAX[mode];
  const nums = Array.from({ length: max }, (_, i) => i + 1);

  it('jumlah hasil di frame terakhir benar', () => {
    const f = backtrackingFrames(nums, mode);
    const expected = mode === 'subsets' ? 2 ** max : factorial(max);
    expect(last(f).vars?.['jumlah hasil']).toBe(expected);
    expect(backtrackingResults(nums, mode)).toHaveLength(expected);
  });

  it('tiap simpul dikunjungi sekali: 2 frame per simpul selain akar + awal + akhir', () => {
    const f = backtrackingFrames(nums, mode);
    const nodeCount = last(f).state.nodes.length;
    expect(f.length).toBe(1 + (nodeCount - 1) * 2 + 1);
  });

  it('pohon hanya tumbuh: simpul tidak hilang dan posisinya tidak berubah', () => {
    const f = backtrackingFrames(nums, mode);
    const pos = new Map<string, [number, number]>();
    let prev = 0;
    for (const fr of f) {
      expect(fr.state.nodes.length).toBeGreaterThanOrEqual(prev);
      prev = fr.state.nodes.length;
      for (const nd of fr.state.nodes) {
        const seen = pos.get(nd.id);
        if (seen) expect([nd.x, nd.y]).toEqual(seen);
        else pos.set(nd.id, [nd.x, nd.y]);
        expect(nd.x).toBeGreaterThanOrEqual(0);
        expect(nd.x).toBeLessThanOrEqual(100);
        expect(nd.y).toBeGreaterThanOrEqual(0);
        expect(nd.y).toBeLessThanOrEqual(100);
      }
      const ids = new Set(fr.state.nodes.map((x) => x.id));
      for (const [a, b] of fr.state.edges) {
        expect(ids.has(a)).toBe(true);
        expect(ids.has(b)).toBe(true);
      }
    }
  });

  it('paling banyak satu simpul aktif per frame, dan frame terakhir semuanya selesai', () => {
    const f = backtrackingFrames(nums, mode);
    for (const fr of f.slice(0, -1)) {
      expect(fr.state.nodes.filter((x) => x.status === 'aktif').length).toBe(1);
    }
    expect(last(f).state.nodes.every((x) => x.status === 'selesai')).toBe(true);
  });

  it('nomor baris ada di kode dan tiap frame punya pesan', () => {
    for (const fr of backtrackingFrames(nums, mode)) {
      expect(fr.message.length).toBeGreaterThan(5);
      expect(fr.line).toBeGreaterThanOrEqual(1);
      expect(fr.line).toBeLessThanOrEqual(BACKTRACK_CODE[mode].length);
    }
  });

  it('pertanyaan: kunci jawaban valid dan opsi >= 2', () => {
    for (const fr of backtrackingFrames(nums, mode)) {
      if (!fr.question) continue;
      expect(fr.question.options.length).toBeGreaterThanOrEqual(2);
      expect(fr.question.answer).toBeGreaterThanOrEqual(0);
      expect(fr.question.answer).toBeLessThan(fr.question.options.length);
    }
  });

  it('input kosong dan satu angka tidak error', () => {
    const empty = backtrackingFrames([], mode);
    expect(empty.length).toBeGreaterThanOrEqual(2);
    expect(last(empty).vars?.['jumlah hasil']).toBe(1); // [] untuk subsets, [] (permutasi kosong) untuk permutasi
    const one = backtrackingFrames([7], mode);
    expect(last(one).vars?.['jumlah hasil']).toBe(mode === 'subsets' ? 2 : 1);
  });
});
