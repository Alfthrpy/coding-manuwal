/** Helper kode lesson dan urutan "berikutnya" (murni, dipakai header, sidebar, dan island). */

/** "f1-03" menjadi "F1·03" untuk tampilan. */
export function displayCode(id: string): string {
  return id.toUpperCase().replace('-', '·');
}

/** Lesson pertama (menurut urutan kurikulum) yang belum selesai, atau undefined bila semua selesai. */
export function nextLessonId(
  ordered: readonly string[],
  done: Record<string, string>,
): string | undefined {
  const sorted = [...ordered].sort();
  return sorted.find((id) => !(id in done));
}
