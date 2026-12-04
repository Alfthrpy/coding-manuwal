export function upperBound(nums: number[], target: number): number {
  // Indeks pertama dengan nums[i] > target (nums.length bila tidak ada). nums terurut naik.
  // Sama dengan bisect_right di Python. Jumlah kemunculan target =
  // upperBound(nums, target) - lowerBound(nums, target).
  let lo = 0;
  let hi = nums.length;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid]! > target) {
      // satu-satunya beda dari lowerBound: > bukan >=
      hi = mid;
    } else {
      lo = mid + 1;
    }
  }
  return lo;
}
