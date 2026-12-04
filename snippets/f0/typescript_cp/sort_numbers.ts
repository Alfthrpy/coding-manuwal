// sort() bawaan membandingkan sebagai STRING: [10, 2, 1].sort() -> [1, 10, 2]. Selalu beri comparator.
// Jangan tulis (a, b) => a - b untuk angka sangat besar / Infinity - Infinity = NaN; di sini aman
// karena kita bandingkan dengan < dan >.
export function sortNumbers(nums: number[]): number[] {
  return [...nums].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)); // salinan, input tidak berubah
}

// Cara cepat untuk array besar: typed array, sort-nya numerik secara bawaan.
export function sortNumbersFast(nums: number[]): number[] {
  return Array.from(Float64Array.from(nums).sort());
}
