export function searchRotated(nums: number[], target: number): number {
  // Cari target di array terurut yang diputar (nilai unik). Mengembalikan indeks atau -1.
  // Dua tahap, keduanya "indeks pertama yang predikatnya true":
  // 1) pivot = indeks pertama dengan nums[i] <= nums[n-1] (titik awal urutan asli),
  // 2) binary search biasa pada array "virtual" nums[(i + pivot) % n] yang sudah terurut.
  const n = nums.length;
  if (n === 0) return -1;
  const last = nums[n - 1]!;
  let lo = 0;
  let hi = n - 1; // pred(n - 1) pasti true, jadi pivot ada di [0, n - 1]
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid]! <= last) {
      hi = mid;
    } else {
      lo = mid + 1;
    }
  }
  const pivot = lo;

  lo = 0;
  hi = n;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[(mid + pivot) % n]! >= target) {
      hi = mid;
    } else {
      lo = mid + 1;
    }
  }
  if (lo < n && nums[(lo + pivot) % n] === target) return (lo + pivot) % n;
  return -1;
}
