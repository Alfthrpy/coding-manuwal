import { describe, expect, it } from 'vitest';
import { displayCode, nextLessonId } from './lessonCode';

describe('displayCode', () => {
  it('memakai titik tengah', () => expect(displayCode('f1-03')).toBe('F1·03'));
});

describe('nextLessonId', () => {
  it('mengambil yang pertama belum selesai menurut urutan id', () => {
    expect(nextLessonId(['f1-03', 'f0-01', 'f1-01'], { 'f0-01': 'x' })).toBe('f1-01');
  });
  it('kosong atau semua selesai', () => {
    expect(nextLessonId([], {})).toBeUndefined();
    expect(nextLessonId(['f0-01'], { 'f0-01': 'x' })).toBeUndefined();
  });
});
