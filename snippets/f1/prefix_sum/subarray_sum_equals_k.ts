export function subarraySumEqualsK(nums: number[], k: number): number {
  // Banyak subarray kontigu dengan jumlah k. Boleh ada angka negatif. O(n) rata-rata.
  const seen = new Map<number, number>([[0, 1]]); // prefix sum -> berapa kali muncul; prefix kosong = 0
  let total = 0;
  let count = 0;
  for (const x of nums) {
    total += x;
    count += seen.get(total - k) ?? 0; // prefix lama yang selisihnya k
    seen.set(total, (seen.get(total) ?? 0) + 1);
  }
  return count;
}
