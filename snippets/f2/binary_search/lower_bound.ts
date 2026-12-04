export function lowerBound(nums: number[], target: number): number {
  // Indeks pertama dengan nums[i] >= target (nums.length bila tidak ada). nums terurut naik.
  // Sama dengan bisect_left di Python.
  let lo = 0;
  let hi = nums.length;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid]! >= target) {
      hi = mid;
    } else {
      lo = mid + 1;
    }
  }
  return lo;
}
