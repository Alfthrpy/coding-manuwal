export function sortMultiKey(nums: number[]): number[] {
  // Urutkan berdasarkan frekuensi NAIK; frekuensi sama -> nilai TURUN (LeetCode 1636).
  const freq = new Map<number, number>();
  for (const x of nums) freq.set(x, (freq.get(x) ?? 0) + 1);
  // Comparator multi-kriteria: kriteria pertama dulu; hanya bila seri (selisih 0) pakai kriteria kedua.
  return [...nums].sort((a, b) => freq.get(a)! - freq.get(b)! || b - a);
}
