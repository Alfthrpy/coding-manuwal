export function coordinateCompress(values: number[]): number[] {
  // Ganti tiap nilai dengan peringkatnya (0-based) di antara nilai unik terurut.
  // [100, 5, 5, 1000] -> [1, 0, 0, 2]. Urutan relatif tetap, angka jadi kecil (0..k-1).
  const uniqueSorted = [...new Set(values)].sort((a, b) => a - b); // comparator numerik wajib
  const rank = new Map<number, number>();
  uniqueSorted.forEach((v, i) => rank.set(v, i));
  return values.map((v) => rank.get(v)!);
}
