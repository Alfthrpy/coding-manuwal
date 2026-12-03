import { describe, expect, it } from 'vitest';
import {
  GROWTH,
  QUIZ,
  curvePoints,
  estimateSeconds,
  formatCount,
  formatDuration,
  growthById,
  maxN,
  nFromSlider,
  verdict,
} from './bigO';

describe('GROWTH', () => {
  it('nilai di n = 1024', () => {
    const at = (id: Parameters<typeof growthById>[0]) => growthById(id).ops(1024);
    expect(at('const')).toBe(1);
    expect(at('log')).toBe(10);
    expect(at('lin')).toBe(1024);
    expect(at('nlogn')).toBe(10240);
    expect(at('quad')).toBe(1048576);
    expect(at('exp')).toBe(Infinity);
  });
  it('urutan pertumbuhan menaik untuk n = 30', () => {
    const v = GROWTH.map((g) => g.ops(30));
    expect([...v].sort((a, b) => a - b)).toEqual(v);
  });
});

describe('estimasi waktu', () => {
  it('Python 10^7/detik, TypeScript 10^8/detik', () => {
    expect(estimateSeconds(1e7, 'python')).toBe(1);
    expect(estimateSeconds(1e8, 'typescript')).toBe(1);
    expect(estimateSeconds(0, 'python')).toBe(0);
  });
  it('verdict', () => {
    expect(verdict(0.1, 1)).toBe('aman');
    expect(verdict(0.3, 1)).toBe('aman');
    expect(verdict(0.31, 1)).toBe('mepet');
    expect(verdict(1, 1)).toBe('mepet');
    expect(verdict(1.01, 1)).toBe('lambat');
    expect(verdict(Infinity, 1)).toBe('lambat');
  });
});

describe('format', () => {
  it('formatCount', () => {
    expect(formatCount(0)).toBe('0');
    expect(formatCount(1)).toBe('1');
    expect(formatCount(999)).toBe('999');
    expect(formatCount(3.3)).toBe('3,3');
    expect(formatCount(1000)).toBe('1,0 × 10³');
    expect(formatCount(1_500_000)).toBe('1,5 × 10⁶');
    expect(formatCount(1e12)).toBe('1,0 × 10¹²');
    expect(formatCount(Infinity)).toBe('lebih dari 10³⁰⁸');
  });
  it('formatDuration', () => {
    expect(formatDuration(0)).toBe('kurang dari 1 ms');
    expect(formatDuration(0.0005)).toBe('kurang dari 1 ms');
    expect(formatDuration(0.25)).toBe('250 ms');
    expect(formatDuration(1)).toBe('1,0 detik');
    expect(formatDuration(90)).toBe('1,5 menit');
    expect(formatDuration(7200)).toBe('2,0 jam');
    expect(formatDuration(86400 * 3)).toBe('3,0 hari');
    expect(formatDuration(365 * 86400 * 5)).toBe('5,0 tahun');
    expect(formatDuration(365 * 86400 * 5e9)).toBe('5,0 × 10⁹ tahun');
    expect(formatDuration(Infinity)).toBe('jauh melebihi umur alam semesta');
  });
});

describe('maxN', () => {
  const g = (id: Parameters<typeof growthById>[0]) => growthById(id);
  it('linear dan kuadrat', () => {
    expect(maxN(g('lin'), 1e8)).toBe(1e8);
    expect(maxN(g('quad'), 1e8)).toBe(1e4);
    expect(maxN(g('quad'), 99)).toBe(9);
  });
  it('eksponensial', () => {
    expect(maxN(g('exp'), 1e8)).toBe(26); // 2^26 = 6,7e7 <= 1e8 < 2^27
    expect(maxN(g('exp'), 1)).toBe(0);
    expect(maxN(g('exp'), 2)).toBe(1);
  });
  it('n log n', () => {
    const n = maxN(g('nlogn'), 1e8)!;
    expect(g('nlogn').ops(n)).toBeLessThanOrEqual(1e8);
    expect(g('nlogn').ops(n + 1)).toBeGreaterThan(1e8);
  });
  it('tak terbatas dan tidak muat', () => {
    expect(maxN(g('const'), 10)).toBeNull();
    expect(maxN(g('log'), 1e8)).toBeNull();
    expect(maxN(g('const'), 0)).toBe(0);
  });
});

describe('nFromSlider', () => {
  it('log skala', () => {
    expect(nFromSlider(0)).toBe(1);
    expect(nFromSlider(10)).toBe(10);
    expect(nFromSlider(50)).toBe(100_000);
    expect(nFromSlider(90)).toBe(1_000_000_000);
  });
});

describe('curvePoints', () => {
  it('kurva linear tidak keluar grafik', () => {
    const { points, exitsAt } = curvePoints(growthById('lin'), 20, 400);
    expect(exitsAt).toBeNull();
    expect(points[0]).toEqual({ x: 1, y: 1 });
    expect(points[points.length - 1]).toEqual({ x: 20, y: 20 });
  });
  it('2^n keluar dan titik terakhir tepat di tepi atas', () => {
    const { points, exitsAt } = curvePoints(growthById('exp'), 30, 900);
    expect(exitsAt).not.toBeNull();
    expect(exitsAt!).toBeLessThan(30);
    const last = points[points.length - 1]!;
    expect(last.y).toBe(900);
    expect(points.every((p) => p.y <= 900)).toBe(true);
  });
  it('kurva nonkonstan memotong dengan x yang kecil dari xMax', () => {
    const { points } = curvePoints(growthById('quad'), 10, 50);
    expect(points[points.length - 1]!.y).toBe(50);
    expect(points[points.length - 1]!.x).toBeLessThan(10);
  });
});

describe('QUIZ', () => {
  it('struktur valid', () => {
    const ids = new Set<string>();
    for (const q of QUIZ) {
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
      expect(q.options.length).toBeGreaterThanOrEqual(2);
      expect(Number.isInteger(q.answer)).toBe(true);
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(q.options.length);
      expect(q.why.length).toBeGreaterThan(10);
    }
    expect(QUIZ.length).toBeGreaterThanOrEqual(5);
  });
});
