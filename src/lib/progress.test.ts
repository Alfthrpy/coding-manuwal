import { describe, expect, it, vi } from 'vitest';
import { createStore, parseProgress, STORAGE_KEY, type StorageLike } from './progress';

function fakeStorage(initial?: string): StorageLike & { raw: () => string | null } {
  let v: string | null = initial ?? null;
  return {
    getItem: () => v,
    setItem: (_k, val) => void (v = val),
    raw: () => v,
  };
}
const fixed = () => new Date('2026-12-03T10:00:00.000Z');

describe('progress store', () => {
  it('mulai kosong', () => {
    const s = createStore(fakeStorage(), fixed);
    expect(s.get()).toEqual({ lessons: {}, problems: {} });
    expect(s.isLessonDone('f1-01')).toBe(false);
  });

  it('toggleLesson menyimpan tanggal ISO lalu membatalkan', () => {
    const st = fakeStorage();
    const s = createStore(st, fixed);
    expect(s.toggleLesson('f1-01')).toBe(true);
    expect(s.get().lessons['f1-01']).toBe('2026-12-03T10:00:00.000Z');
    expect(JSON.parse(st.raw() ?? '{}').lessons['f1-01']).toBeDefined();
    expect(s.toggleLesson('f1-01')).toBe(false);
    expect(s.isLessonDone('f1-01')).toBe(false);
  });

  it('toggleProblem memakai url sebagai key', () => {
    const s = createStore(fakeStorage(), fixed);
    const url = 'https://leetcode.com/problems/two-sum/';
    expect(s.toggleProblem(url)).toBe(true);
    expect(s.isProblemDone(url)).toBe(true);
    expect(s.get().lessons).toEqual({});
  });

  it('subscribe dipanggil tiap perubahan dan bisa berhenti', () => {
    const s = createStore(fakeStorage(), fixed);
    const fn = vi.fn();
    const off = s.subscribe(fn);
    s.toggleLesson('f0-01');
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn.mock.calls[0]?.[0].lessons['f0-01']).toBeDefined();
    off();
    s.toggleLesson('f0-02');
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('data rusak di storage → dianggap kosong, tidak melempar', () => {
    const s = createStore(fakeStorage('{bukan json'), fixed);
    expect(s.get()).toEqual({ lessons: {}, problems: {} });
    const s2 = createStore(fakeStorage('[1,2]'), fixed);
    expect(s2.get()).toEqual({ lessons: {}, problems: {} });
  });

  it('storage yang melempar saat menulis tidak merusak toggle', () => {
    const bad: StorageLike = {
      getItem: () => null,
      setItem: () => {
        throw new Error('quota');
      },
    };
    const s = createStore(bad, fixed);
    expect(() => s.toggleLesson('f1-01')).not.toThrow();
  });

  it('export lalu import mengembalikan data yang sama', () => {
    const a = createStore(fakeStorage(), fixed);
    a.toggleLesson('f1-03');
    a.toggleProblem('https://leetcode.com/problems/3sum/');
    const json = a.exportJSON();
    const b = createStore(fakeStorage(), fixed);
    b.importJSON(json);
    expect(b.get()).toEqual(a.get());
  });

  it('import menimpa data lama dan memberi tahu subscriber', () => {
    const s = createStore(fakeStorage(), fixed);
    s.toggleLesson('f9-01');
    const fn = vi.fn();
    s.subscribe(fn);
    s.importJSON(JSON.stringify({ lessons: { 'f2-03': '2026-01-01T00:00:00.000Z' } }));
    expect(s.get()).toEqual({ lessons: { 'f2-03': '2026-01-01T00:00:00.000Z' }, problems: {} });
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('import menolak format salah dan tidak mengubah data', () => {
    const s = createStore(fakeStorage(), fixed);
    s.toggleLesson('f1-01');
    expect(() => s.importJSON('bukan json')).toThrow();
    expect(() => s.importJSON('[]')).toThrow();
    expect(() => s.importJSON('{"lessons":{"f1-01":5}}')).toThrow();
    expect(s.isLessonDone('f1-01')).toBe(true);
  });
});

describe('parseProgress', () => {
  it('menyimpan notes bila valid', () => {
    expect(parseProgress('{"lessons":{},"problems":{},"notes":{"f1-01":"catatan"}}').notes).toEqual(
      {
        'f1-01': 'catatan',
      },
    );
  });
  it('menolak notes bukan record string', () => {
    expect(() => parseProgress('{"notes":{"a":1}}')).toThrow();
  });
  it('kunci storage sesuai PLAN', () => {
    expect(STORAGE_KEY).toBe('dsa-dojo:v1');
  });
});
